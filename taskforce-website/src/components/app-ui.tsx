// Web versions of the app's Taskforce-only components (Figma design system v1:
// Task row 4:34, Evidence 3:407, Evidence group 10:737, Source icon 10:23,
// Review card 5:6). They are pictures of the product, not controls.

export type Service = "notion" | "slack" | "google";

export function SourceIcon({ service }: { service: Service }) {
  return (
    <span className="source-icon">
      <span className={`glyph glyph-${service}`} />
    </span>
  );
}

// `previousDue` shows a moved deadline: the old value struck out, then the new one.
export function TaskRow({ title, due, previousDue, overdue = false }: {
  title: string; due: string; previousDue?: string; overdue?: boolean;
}) {
  return (
    <div className="task-row">
      <span className="task-check" />
      <div className="task-content">
        <p className="task-title">{title}</p>
        <p className={overdue ? "task-due is-overdue" : "task-due"}>
          {previousDue && <><s className="due-old">{previousDue}</s> </>}
          <span className={previousDue ? "due-new" : undefined}>{due}</span>
        </p>
      </div>
    </div>
  );
}

// `marked` draws the highlighter over the quote, matching the same line in the source.
export function Evidence({ service, quote, date, source, marked = false }: {
  service: Service; quote: string; date: string; source: string; marked?: boolean;
}) {
  return (
    <div className="evidence">
      <SourceIcon service={service} />
      <div className="evidence-content">
        <p className="evidence-quote">{marked ? <mark className="marker">{quote}</mark> : quote}</p>
        <p className="evidence-meta">
          <span>{date}</span>
          <span>·</span>
          <span className="evidence-source">{source}</span>
        </p>
      </div>
    </div>
  );
}

export function EvidenceGroup({ services, children }: { services: Service[]; children: React.ReactNode }) {
  return (
    <div className="evidence-group">
      <div className="sources-header">
        <span className="source-stack">
          {services.map((service) => <SourceIcon key={service} service={service} />)}
        </span>
        <span>Sources {services.length}</span>
      </div>
      {children}
    </div>
  );
}

export function ReviewCard({ title, value, children }: { title: string; value: string; children: React.ReactNode }) {
  return (
    <div className="review-card">
      <div className="review-title">
        <p>{title}</p>
        <span>{value}</span>
      </div>
      {children}
      <div className="review-actions">
        <span className="review-confirm">Confirm</span>
        <span className="review-dismiss">Dismiss</span>
      </div>
    </div>
  );
}

// Task status marks from the app (TaskStatusMark): To Do ring, In Progress ring with a dot, Done filled with a check.
export type TaskState = "toDo" | "inProgress" | "done";

export function StatusMark({ state }: { state: TaskState }) {
  return (
    <span className={`status-mark status-${state}`}>
      {state === "done" && (
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 6.2 2 2L9 4" /></svg>
      )}
    </span>
  );
}

type LauncherTask = { title: string; due: string; state?: TaskState; urgent?: boolean; selected?: boolean };

// The Mac launcher (Option+Space): search field, the task groups, and the selected task's source line.
export function Launcher({ sections, children }: {
  sections: { label: string; tasks: LauncherTask[] }[];
  children?: React.ReactNode;
}) {
  return (
    <div className="launcher">
      <div className="launcher-search">
        <svg className="launcher-search-icon" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m12.5 12.5 4 4" />
        </svg>
        <span>Search</span>
      </div>
      {sections.map((section) => (
        <div key={section.label}>
          <p className="launcher-label">{section.label}</p>
          <div className="launcher-list">
            {section.tasks.map((task) => (
              <div key={task.title} className={task.selected ? "launcher-row is-selected" : "launcher-row"}>
                <div className="launcher-row-main">
                  <StatusMark state={task.state ?? "toDo"} />
                  <span className="launcher-title">{task.title}</span>
                  <span className={task.urgent ? "launcher-due is-overdue" : "launcher-due"}>{task.due}</span>
                </div>
                {task.selected && children && <div className="launcher-detail">{children}</div>}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="launcher-footer">
        <span>Open <kbd>↵</kbd></span>
        <span>Actions <kbd>⌘K</kbd></span>
      </div>
    </div>
  );
}

// iPhone 16 Pro, drawn: titanium band, side buttons, bezel, Dynamic Island, status bar, home indicator.
// The screen is the app's one iPhone screen (HomeView): Review card on top, then In Progress,
// To Do and Done Today.
export function IPhone({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="iphone" role="img" aria-label={label}>
      <span className="iphone-button iphone-action" />
      <span className="iphone-button iphone-volume-up" />
      <span className="iphone-button iphone-volume-down" />
      <span className="iphone-button iphone-power" />
      <div className="iphone-bezel">
        <div className="iphone-screen">
          <div className="ios-status">
            <span className="ios-time">9:41</span>
            <span className="ios-island" />
            <span className="ios-indicators">
              <svg viewBox="0 0 18 12" className="ios-signal"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 16 12" className="ios-wifi"><path d="M8 11.6 5.6 9.2a3.4 3.4 0 0 1 4.8 0Z" /><path d="M3.4 7a6.6 6.6 0 0 1 9.2 0l-1.4 1.4a4.6 4.6 0 0 0-6.4 0Z" /><path d="M1.1 4.7a9.9 9.9 0 0 1 13.8 0l-1.4 1.4a7.9 7.9 0 0 0-11 0Z" /></svg>
              <svg viewBox="0 0 28 13" className="ios-battery"><rect x="0.5" y="0.5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" /><rect x="2.5" y="2.5" width="17" height="8" rx="2.2" /><path d="M26 4.5v4a2 2 0 0 0 0-4Z" opacity="0.45" /></svg>
            </span>
          </div>
          <div className="ios-toolbar">
            <svg viewBox="0 0 22 22"><path d="M11 3.5v15M3.5 11h15" /></svg>
            <svg viewBox="0 0 22 22"><circle cx="11" cy="11" r="9.25" /><circle cx="11" cy="8.6" r="3.2" /><path d="M5.2 17.3c1.4-2.2 3.5-3.3 5.8-3.3s4.4 1.1 5.8 3.3" /></svg>
          </div>
          <div className="ios-content app-ui">{children}</div>
          <span className="ios-home" />
        </div>
      </div>
    </div>
  );
}

export function PhoneGroup({ title, aside }: { title: string; aside?: string }) {
  return (
    <div className="ios-group">
      <p>{title}</p>
      {aside && <span>{aside}</span>}
    </div>
  );
}

export function PhoneRow({ title, due, state, urgent = false }: { title: string; due?: string; state: TaskState; urgent?: boolean }) {
  return (
    <div className={`ios-row ios-row-${state}`}>
      <StatusMark state={state} />
      <div className="ios-row-text">
        <p>{title}</p>
        {due && <span className={urgent ? "is-overdue" : undefined}>{due}</span>}
      </div>
    </div>
  );
}
