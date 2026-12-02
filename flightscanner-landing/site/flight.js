(() => {
  const TRIPS = window.TRIPS;                     // defined in the page: one entry per destination
  const DEFAULT = Object.keys(TRIPS)[0];
  const FRAME = 1 / 24;
  const root = document.documentElement;
  const flight = document.getElementById("flight");
  const stage = document.getElementById("stage");
  const film = document.getElementById("film");
  const experience = document.getElementById("experience");
  const picker = document.querySelector('#booking select[name="to"]');
  const chrome = [document.querySelector(".nav"), document.getElementById("booking")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const HINT_OUT = [0.01, 0.06];
  const clamp01 = v => Math.min(1, Math.max(0, v));
  const ramp = (v, [a, b]) => clamp01((v - a) / (b - a));
  const ease = t => t * t * (3 - 2 * t);
  const has = key => Object.prototype.hasOwnProperty.call(TRIPS, key);
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const once = (el, type, ms) => new Promise(done => {
    const finish = () => { clearTimeout(timer); el.removeEventListener(type, finish); done(); };
    const timer = setTimeout(finish, ms);
    el.addEventListener(type, finish);
  });

  let trip = has(root.dataset.trip) ? root.dataset.trip : DEFAULT;

  // Everything about a destination except its film: theme, flag, the section below, the title.
  function dress(key) {
    const t = TRIPS[key];
    trip = key;
    root.dataset.trip = key;
    root.classList.toggle("day", !!t.day);
    root.style.setProperty("--poster", `url("${t.poster}")`);
    root.style.setProperty("--still", `url("${t.still}")`);
    film.poster = t.poster;
    picker.value = key;
    picker.className = t.flag;
    flight.setAttribute("aria-label", t.label);
    const image = experience.querySelector("img");
    image.src = t.still;
    image.alt = t.alt;
    experience.querySelector("h2").replaceChildren("Experience", document.createElement("br"), t.place);
    document.title = `Flightscanner · Book your journey to ${t.city}`;
  }

  function reveal() {
    const r = experience.getBoundingClientRect();
    root.style.setProperty("--reveal", clamp01(1 - r.top / innerHeight).toFixed(3));
  }

  function remember(key) {
    const url = new URL(location.href);
    if (key === DEFAULT) url.searchParams.delete("to");
    else url.searchParams.set("to", key);
    history.replaceState(null, "", url);
  }

  dress(trip);

  // Reduced motion: no fly-through. One still frame with the interface already in place.
  if (still) {
    root.classList.add("still");
    root.style.setProperty("--ui", "1");
    picker.addEventListener("change", () => {
      if (!has(picker.value)) return;
      dress(picker.value);
      remember(picker.value);
    });
    addEventListener("scroll", reveal, { passive: true });
    reveal();
    return;
  }

  let duration = 0, target = 0, shown = -1, raf = 0, last = 0;

  const span = () => flight.offsetHeight - innerHeight;
  function progress() {
    const s = span();
    return s > 0 ? clamp01(-flight.getBoundingClientRect().top / s) : 0;
  }

  // The interface stays out of the way while the camera is still inside the cabin, then fades in
  // once it has passed through the window (uiIn). A film that ends in cloud finishes on pure white (whiteOut).
  function layout() {
    const t = TRIPS[trip];
    const p = progress();
    target = p;
    const white = t.whiteOut ? ease(ramp(p, t.whiteOut)) : 0;
    const ui = ease(ramp(p, t.uiIn)) * (1 - white);
    root.style.setProperty("--white", white.toFixed(3));
    root.style.setProperty("--ui", ui.toFixed(3));
    root.style.setProperty("--hint", (1 - ramp(p, HINT_OUT)).toFixed(3));
    // While the interface is faded out it must not be reachable by keyboard, pointer or screen reader.
    const off = ui < 0.05;
    root.classList.toggle("ui-off", off);
    for (const el of chrome) el.inert = off;
    reveal();
    if (!raf) raf = requestAnimationFrame(step);
  }

  // Ease the film toward the scroll position so a mouse-wheel notch does not look like a jump cut.
  // The easing is time-based, so it feels the same at 60 Hz and 120 Hz.
  function step(now) {
    raf = 0;
    if (!duration) return;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
    last = now;
    if (shown < 0) shown = target;
    shown += (target - shown) * (1 - Math.exp(-dt * 10.5));
    if (Math.abs(target - shown) < 0.0004) shown = target;
    const t = Math.min(duration - FRAME, shown * duration);
    // Browsers may report currentTime snapped to a frame, so anything within half a frame counts as there.
    if (!film.seeking && Math.abs(film.currentTime - t) > FRAME / 2) film.currentTime = t;
    if (shown !== target || film.seeking) raf = requestAnimationFrame(step);
    else last = 0;
  }

  film.addEventListener("loadedmetadata", () => {
    duration = film.duration;
    // iOS Safari does not paint seeked frames of a video that has never played.
    const primed = film.play();
    if (primed) primed.then(() => film.pause()).catch(() => {});
    layout();
  });
  film.addEventListener("seeked", () => { if (!raf) raf = requestAnimationFrame(step); });

  // "Your Bookings" and "Explore the sights" point at the booking card, which only exists
  // once the camera is out of the window: go to that point of the flight instead of the element's top.
  for (const link of document.querySelectorAll('a[href="#booking"]')) {
    link.addEventListener("click", e => {
      e.preventDefault();
      const top = flight.getBoundingClientRect().top + scrollY + span() * 0.42;
      scrollTo({ top, behavior: "smooth" });
      setTimeout(() => document.querySelector("#booking select").focus({ preventScroll: true }), 700);
    });
  }

  // Download a whole film before scrubbing it, so seeking never waits on the network.
  // If that stalls, fall back to letting the browser stream it. Each film is fetched once.
  const films = new Map();
  const fetched = {};                       // key -> fraction downloaded so far
  function fetchFilm(key) {
    if (!films.has(key)) {
      fetched[key] = 0;
      films.set(key, download(TRIPS[key].film, part => {
        fetched[key] = part;
        if (key === trip) root.style.setProperty("--load", part.toFixed(3));
      }));
    }
    return films.get(key);
  }
  async function download(src, onProgress) {
    const abort = new AbortController();
    let stall = setTimeout(() => abort.abort(), 8000);
    try {
      const res = await fetch(src, { signal: abort.signal });
      if (!res.ok || !res.body) throw new Error("no stream");
      const total = +res.headers.get("content-length") || 0;
      const reader = res.body.getReader();
      const chunks = [];
      let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        clearTimeout(stall);
        stall = setTimeout(() => abort.abort(), 8000);   // no bytes for 8 s counts as stalled
        chunks.push(value);
        got += value.length;
        if (total) onProgress(got / total);
      }
      return URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
    } catch {
      return src;                // opened from disk, stalled, or streaming unavailable
    } finally {
      clearTimeout(stall);
    }
  }

  // Put a destination's film on the stage and wait until its frame for the current scroll position is up.
  let showing = 0;
  async function showFilm(key) {
    const mine = ++showing;
    root.classList.remove("ready");
    const pending = fetchFilm(key);
    root.style.setProperty("--load", (fetched[key] || 0).toFixed(3));
    const url = await pending;
    if (mine !== showing) return;   // a newer choice has taken over the stage
    root.style.setProperty("--load", "1");
    root.classList.add("ready");
    duration = 0;
    shown = -1;
    film.src = url;
    await once(film, "loadeddata", 4000);
    await wait(60);              // lets the scroll loop ask for the right frame
    if (film.seeking) await once(film, "seeked", 2000);
  }

  // Choosing a destination swaps the film behind a short dip to dark, keeping the scroll position.
  // "wanted" is the latest choice, which can be ahead of "trip" (what is on stage) while a swap is under way.
  let swap = 0, wanted = trip;
  picker.addEventListener("change", async () => {
    const key = picker.value;
    if (!has(key) || key === wanted) return;
    wanted = key;
    const mine = ++swap;
    remember(key);
    stage.classList.add("swapping");
    await wait(260);
    if (mine !== swap) return;
    dress(key);
    layout();
    await showFilm(key);
    if (mine === swap) stage.classList.remove("swapping");
  });

  addEventListener("scroll", layout, { passive: true });
  addEventListener("resize", layout);
  layout();
  showFilm(trip).then(() => {
    // Fetch the other destinations quietly so switching is instant, unless the visitor asked to save data.
    if (navigator.connection && navigator.connection.saveData) return;
    for (const key of Object.keys(TRIPS)) fetchFilm(key);
  });
})();
