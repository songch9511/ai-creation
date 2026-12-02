import { LandingPricing } from "./pricing-plans";
import { copy, privacyPolicyUrl } from "@/lib/site";
import { macBetaRelease } from "@/lib/mac-beta-release";
import {
  Evidence, EvidenceGroup, IPhone, Launcher, PhoneGroup, PhoneRow, ReviewCard, SourceIcon, TaskRow, type Service,
} from "./app-ui";

// The page's primary action is the version-pinned native Mac beta release asset.
// Until its published size and SHA-256 are confirmed, show a status label instead.
export function CtaButton({ href, size }: { href: string | null; size?: "small" }) {
  const className = size === "small" ? "button button-small" : "button";
  return href
    ? <a className={className} href={href} rel="noopener noreferrer">{copy.cta}</a>
    : <span className={`${className} button-soon`}>{copy.ctaSoon}</span>;
}

// Beta availability is a plain text requirement line. Service marks stay in product examples.
function Requirements() {
  return (
    <p className="requirements">
      <span>{copy.platforms}</span>
      <span aria-hidden="true">·</span>
      <span>{copy.signIn}</span>
      <span aria-hidden="true">·</span>
      <span>{copy.iphoneAvailability}</span>
    </p>
  );
}

// Headline with a drawn loop around its last word (not the closing period). The loop is decoration.
function Headline() {
  const [, lead, word, end] = copy.headline.match(/^(.*\s)(\S+?)(\W*)$/)!;
  return (
    <h1 id="hero-title">
      {lead}
      <span className="circled">
        {word}
        <svg className="circled-loop" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
          <path
            pathLength="1"
            d="M36 72C8 60 8 30 58 17C112 4 216 5 264 20C296 31 294 66 256 80C202 98 92 98 46 87C16 79 4 60 22 41C34 29 60 22 90 18"
          />
        </svg>
      </span>
      {end}
    </h1>
  );
}

// Hero picture: a meeting note with the line you said, and the Mac launcher over it with that
// line turned into a task. The same highlighter marks both. Illustrative content.
function HeroDemo() {
  return (
    <div
      className="hero-demo"
      role="img"
      aria-label="A meeting note, Weekly sync, with the line “I’ll send the proposal by Friday.” highlighted. Over it, the Taskforce launcher lists Send the proposal to Alex, due Friday, with that same line as its source."
    >
      <div className="doc-window">
        <div className="doc-bar">
          <span className="doc-dots"><i /><i /><i /></span>
          <span className="doc-crumbs">
            <SourceIcon service="notion" />
            <span>Meeting notes</span>
            <span className="doc-crumb-sep">/</span>
            <span className="doc-crumb-current">Weekly sync</span>
          </span>
        </div>
        <div className="doc-body">
          <p className="doc-title">Weekly sync</p>
          <p className="doc-meta">Sep 22 · Alex, Jamie, You</p>
          <p className="doc-heading">Notes</p>
          <ul className="doc-list">
            <li>Pilot results are in. Alex wants a proposal for phase two.</li>
            <li>Pricing for phase two is still open.</li>
            <li><b>You:</b> <mark className="marker marker-doc">I’ll send the proposal by Friday.</mark></li>
            <li><b>Jamie:</b> Can your legal team join the review?</li>
            <li>Next sync on Sep 29.</li>
          </ul>
        </div>
      </div>
      <div className="hero-launcher">
        <Launcher
          sections={[{
            label: "To Do",
            tasks: [
              { title: "Send the proposal to Alex", due: "Fri", selected: true },
              { title: "Share feedback on the contract", due: "Wed" },
              { title: "Update the investor deck", due: "Sep 30" },
            ],
          }]}
        >
          <Evidence service="notion" quote="“I’ll send the proposal by Friday.”" date="Sep 22" source="Weekly sync" marked />
        </Launcher>
      </div>
    </div>
  );
}

// Sources panel: the three services around the mark, each with a line it could turn into a task.
const sourceNotes: { service: Service; quote: string; meta: string }[] = [
  { service: "notion", quote: "“I’ll send the proposal by Friday.”", meta: "Sep 22 · Weekly sync" },
  { service: "slack", quote: "“Monday works too.”", meta: "Sep 24 · #sales · Alex" },
  { service: "google", quote: "“Can you share feedback on the contract by Wednesday?”", meta: "Sep 23 · Jamie" },
];

// Mac: a MacBook display with the menu bar, the Taskforce popup under its menu bar icon, and the
// option and space keys that open it. Illustrative content.
function MacScene() {
  return (
    <div
      className="mac-scene"
      role="img"
      aria-label="A Mac with the Taskforce popup open under its menu bar icon after pressing Option and Space. In Progress: Send the proposal to Alex, due today. To Do: Share feedback on the contract, Wednesday, and Update the investor deck, Sep 30."
    >
      <div className="mac-display">
        <div className="mac-screen">
          <div className="mac-menubar">
            <span className="mac-menus"><b>Notes</b><span>File</span><span>Edit</span></span>
            <span className="mac-status">
              <span className="mac-status-app"><img src="/brand/mark.svg" alt="" width={16} height={11} /></span>
              <svg viewBox="0 0 16 12" className="mac-status-icon"><path d="M8 11.6 5.6 9.2a3.4 3.4 0 0 1 4.8 0Z" /><path d="M3.4 7a6.6 6.6 0 0 1 9.2 0l-1.4 1.4a4.6 4.6 0 0 0-6.4 0Z" /><path d="M1.1 4.7a9.9 9.9 0 0 1 13.8 0l-1.4 1.4a7.9 7.9 0 0 0-11 0Z" /></svg>
              <span>Tue Sep 30</span>
              <span>9:41</span>
            </span>
          </div>
          <span className="mac-notch" />
          <div className="mac-popup">
            <Launcher
              sections={[
                { label: "In Progress", tasks: [{ title: "Send the proposal to Alex", due: "Today", state: "inProgress", urgent: true, selected: true }] },
                { label: "To Do", tasks: [
                  { title: "Share feedback on the contract", due: "Wed" },
                  { title: "Update the investor deck", due: "Sep 30" },
                ] },
              ]}
            />
          </div>
        </div>
      </div>
      <div className="mac-keys">
        <span className="keycap keycap-option"><span className="keycap-glyph">⌥</span><span className="keycap-name">option</span></span>
        <span className="keycap keycap-space" />
      </div>
    </div>
  );
}

function PhoneScene() {
  return (
    <IPhone label="An iPhone showing Taskforce. Review 1 of 2: Loop in the legal team, Thursday, from “Can your legal team join the review?”, with Confirm and Dismiss. In Progress: Send the proposal to Alex, today. To Do: Share feedback on the contract, Wednesday, and Update the investor deck, Sep 30. Done Today: Send the pilot results to Jamie.">
      <PhoneGroup title="Review" aside="1 / 2" />
      <ReviewCard title="Loop in the legal team" value="Thu">
        <Evidence service="notion" quote="“Can your legal team join the review?”" date="Sep 22" source="Weekly sync" />
      </ReviewCard>
      <PhoneGroup title="In Progress" />
      <PhoneRow state="inProgress" title="Send the proposal to Alex" due="Today" urgent />
      <PhoneGroup title="To Do" />
      <PhoneRow state="toDo" title="Share feedback on the contract" due="Wed" />
      <PhoneRow state="toDo" title="Update the investor deck" due="Sep 30" />
      <PhoneGroup title="Done Today" />
      <PhoneRow state="done" title="Send the pilot results to Jamie" />
    </IPhone>
  );
}

// Every stroke has pathLength 1 so the icons can draw themselves in on scroll.
function PrivacyIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    retention: <><rect pathLength={1} x="4" y="5" width="16" height="14" rx="3" /><path pathLength={1} d="M8 10h8M8 14h5" /><path pathLength={1} d="M3 21 21 3" /></>,
    region: <><path pathLength={1} d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle pathLength={1} cx="12" cy="10" r="2.4" /></>,
    delete: <><path pathLength={1} d="M4 7h16M9.5 7V4.5h5V7" /><path pathLength={1} d="M6.5 7l.9 12.5h9.2L17.5 7" /><path pathLength={1} d="M10 11v5M14 11v5" /></>,
    tracking: <><path pathLength={1} d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle pathLength={1} cx="12" cy="12" r="2.8" /><path pathLength={1} d="M4 20 20 4" /></>,
  };
  return <svg className="privacy-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

export function HomePage({ downloadUrl }: { downloadUrl: string | null }) {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Headline />
          <p className="lead">{copy.subhead}</p>
          <div className="cta-group">
            <CtaButton href={downloadUrl} />
            {downloadUrl && (
              <p className="release-version">
                v{macBetaRelease.version} · Build {macBetaRelease.build}
              </p>
            )}
          </div>
        </div>
        <HeroDemo />
      </section>

      <section id="how" className="how" aria-labelledby="how-title">
        <h2 id="how-title" className="section-title">{copy.howTitle}</h2>
        <div className="claim-grid">
          <article className="claim">
            <h3>{copy.claims.evidence}</h3>
            <div
              className="claim-visual app-ui"
              role="img"
              aria-label="Two tasks, each with its source line. Send the proposal to Alex, due Friday: “I’ll send the proposal by Friday.” from the weekly sync on Sep 22. Share feedback on the contract, due Wednesday: “Can you share feedback on the contract by Wednesday?” from Jamie’s email on Sep 23."
            >
              <TaskRow title="Send the proposal to Alex" due="Fri" />
              <Evidence service="notion" quote="“I’ll send the proposal by Friday.”" date="Sep 22" source="Weekly sync" marked />
              <div className="claim-divider" />
              <TaskRow title="Share feedback on the contract" due="Wed" />
              <Evidence service="google" quote="“Can you share feedback on the contract by Wednesday?”" date="Sep 23" source="Jamie" marked />
            </div>
          </article>
          <article className="claim">
            <h3>{copy.claims.updates}</h3>
            <div
              className="claim-visual app-ui"
              role="img"
              aria-label="The same task moves from Friday to Monday. Two sources on it: “I’ll send the proposal by Friday.” from the weekly sync, then “Monday works too.” from Alex in the sales channel."
            >
              <TaskRow title="Send the proposal to Alex" previousDue="Fri" due="Mon" />
              <EvidenceGroup services={["notion", "slack"]}>
                <Evidence service="notion" quote="“I’ll send the proposal by Friday.”" date="Sep 22" source="Weekly sync" />
                <Evidence service="slack" quote="“Monday works too.”" date="Sep 24" source="#sales · Alex" />
              </EvidenceGroup>
            </div>
          </article>
          <article className="claim">
            <h3>{copy.claims.review}</h3>
            <div
              className="claim-visual app-ui"
              role="img"
              aria-label="A review card asks you to confirm or dismiss Loop in the legal team, due Thursday, based on “Can your legal team join the review?”"
            >
              <ReviewCard title="Loop in the legal team" value="Thu">
                <Evidence service="notion" quote="“Can your legal team join the review?”" date="Sep 22" source="Weekly sync" />
              </ReviewCard>
            </div>
          </article>
        </div>
      </section>

      <section className="sources" aria-labelledby="sources-title">
        <div className="sources-panel">
          <div className="sources-center">
            <span className="sources-mark">
              <img src="/brand/mark.svg" alt="" width={36} height={26} />
            </span>
            <h2 id="sources-title" className="section-title">{copy.sourcesTitle}</h2>
            {/* The inline span lets the paragraph light up line by line on scroll. */}
            <p className="sources-text"><span className="lit">{copy.context}</span></p>
            <p className="sources-availability">{copy.serviceAvailability}</p>
          </div>
          <div className="source-floats" aria-hidden="true">
            {sourceNotes.map((note) => (
              <div key={note.service} className={`source-float source-float-${note.service}`}>
                <span className="source-tile">
                  <span className={`glyph glyph-${note.service}`} />
                </span>
                <span className="source-bubble">
                  <span>{note.quote}</span>
                  <span className="source-bubble-meta">{note.meta}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="devices" aria-labelledby="devices-title">
        <h2 id="devices-title" className="section-title">{copy.devicesTitle}</h2>
        <div className="device-grid">
          <article className="device-card device-card-mac">
            <h3>{copy.devices.mac}</h3>
            <div className="device-visual"><MacScene /></div>
          </article>
          <article className="device-card device-card-iphone">
            <h3>{copy.devices.iphone}</h3>
            <div className="device-visual"><PhoneScene /></div>
          </article>
        </div>
      </section>

      <section id="privacy" className="privacy" aria-labelledby="privacy-title">
        <h2 id="privacy-title" className="section-title">{copy.privacyTitle}</h2>
        <a className="pill-link" href={privacyPolicyUrl}>
          {copy.privacyLink}
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" /></svg>
        </a>
        <ul className="privacy-grid">
          {copy.privacy.map((item) => (
            <li key={item.icon}>
              <PrivacyIcon name={item.icon} />
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <LandingPricing />

      <section className="final-cta" aria-labelledby="final-cta-title">
        <h2 id="final-cta-title">{copy.finalCta}</h2>
        <div className="cta-group">
          <CtaButton href={downloadUrl} />
          <Requirements />
        </div>
      </section>
    </main>
  );
}
