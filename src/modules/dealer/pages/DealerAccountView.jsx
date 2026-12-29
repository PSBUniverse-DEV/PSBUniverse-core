import { PROFILE_CHECKLIST, hasText } from "../data/dealerPortal.data";

function show(value) {
  return hasText(value) ? String(value).trim() : null;
}

function Detail({ label, value, mono = false }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className={value ? (mono ? "dp-mono" : undefined) : "is-empty"}>{value || "Not provided"}</dd>
    </div>
  );
}

export default function DealerAccountView({
  dealer,
  creditLimitText,
  dealerSinceText,
  lastLoginText,
  projects = [],
  psbContact = null,
}) {
  const items = PROFILE_CHECKLIST.map((item) => ({ ...item, done: hasText(dealer?.[item.key]) }));
  const doneCount = items.filter((item) => item.done).length;
  const missingCount = items.length - doneCount;
  const percent = Math.round((doneCount / items.length) * 100);
  const cityLine = [show(dealer?.city), [show(dealer?.state), show(dealer?.postal_code)].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  const projectRecords = Array.isArray(projects) ? projects : [];
  const greeting = show(dealer?.contact_person) || show(dealer?.dealer_name) || "there";

  return (
    <section className="dp-page dp-overview">
      <div className="dp-page-head dp-welcome">
        <div>
          <div className="dp-eyebrow">Dealer workspace</div>
          <h1>Welcome, {greeting}</h1>
          <p>Review your account, keep your company details current, and stay up to date with your projects.</p>
        </div>
        <a href="#company" className="dp-btn dp-btn-primary">Edit company profile</a>
      </div>

      <section className="dp-status-banner" aria-label="Account status">
        <span className="dp-status-check" aria-hidden="true">✓</span>
        <div className="dp-status-copy">
          <strong>Your dealer account is active</strong>
          <p>Your account is ready to work with PSB. Keep your contact details current for quotes and delivery updates.</p>
        </div>
        <span className="dp-status-badge">Active</span>
      </section>

      <div className="dp-metrics" aria-label="Account summary">
        <a className="dp-metric" href="#company">
          <span className="dp-metric-label">Profile completion</span>
          <strong className="dp-metric-value">{percent}%</strong>
          <span className="dp-metric-foot">{missingCount ? `${missingCount} ${missingCount === 1 ? "item" : "items"} to complete` : "Profile complete"}</span>
        </a>
        <a className="dp-metric" href="#projects">
          <span className="dp-metric-label">Projects</span>
          <strong className="dp-metric-value">{projectRecords.length}</strong>
          <span className="dp-metric-foot">Linked to your account</span>
        </a>
        <a className="dp-metric" href="#company">
          <span className="dp-metric-label">Credit limit</span>
          <strong className="dp-metric-value dp-mono">{creditLimitText || "Not set"}</strong>
          <span className="dp-metric-foot">Managed by your PSB contact</span>
        </a>
        <a className="dp-metric" href="#security">
          <span className="dp-metric-label">Last sign-in</span>
          <strong className="dp-metric-value">{lastLoginText || "--"}</strong>
          <span className="dp-metric-foot">Central Time (Dallas)</span>
        </a>
      </div>

      <div className="dp-overview-grid">
        <div className="dp-overview-column">
          <section className="dp-panel">
            <div className="dp-panel-head">
              <div>
                <h2>{missingCount ? "Complete your profile" : "Your profile is complete"}</h2>
                <p>A complete profile helps PSB send quotes and paperwork to the right place.</p>
              </div>
              <a href="#company" className="dp-link">Review profile</a>
            </div>
            <div className="dp-panel-body">
              <div className="dp-profile-summary">
                <div
                  className="dp-progress-ring"
                  role="img"
                  aria-label={`Profile ${percent} percent complete`}
                  style={{ "--profile-percent": `${percent}%` }}
                >
                  <span>{percent}%</span>
                </div>
                <div>
                  <strong>{missingCount ? "You’re close to being all set" : "Your profile is up to date"}</strong>
                  <p>{missingCount ? `${missingCount} ${missingCount === 1 ? "detail still needs" : "details still need"} your attention.` : "All profile details are filled in."}</p>
                </div>
              </div>
              <div className="dp-progress-track" aria-hidden="true"><span style={{ width: `${percent}%` }} /></div>
              <ul className="dp-checklist">
                {items.map((item) => (
                  <li key={item.key} className={item.done ? "" : "is-todo"}>
                    <a href={item.href}>
                      <span className="dp-check-dot" aria-hidden="true">{item.done ? "✓" : "!"}</span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="dp-panel">
            <div className="dp-panel-head">
              <div>
                <h2>Recent projects</h2>
                <p>A quick look at work connected to your dealership.</p>
              </div>
              <a href="#projects" className="dp-link">View all</a>
            </div>
            {projectRecords.length === 0 ? (
              <p className="dp-overview-empty">No projects are linked to your dealership yet.</p>
            ) : (
              <ul className="dp-overview-projects">
                {projectRecords.slice(0, 3).map((record) => (
                  <li key={record.key}>
                    <div className="dp-overview-project-main">
                      <strong>{record.title}</strong>
                      <span>{[record.recordLabel, record.location, record.reference ? `Invoice ${record.reference}` : ""].filter(Boolean).join(" · ") || "Project record"}</span>
                    </div>
                    <div className="dp-overview-project-side">
                      {record.status ? <span className="dp-project-status">{record.status}</span> : null}
                      {record.dateText ? <span>{record.dateText}</span> : null}
                      {record.amountText ? <strong className="dp-mono">{record.amountText}</strong> : null}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="dp-overview-column">
          <section className="dp-panel">
            <div className="dp-panel-head">
              <div>
                <h2>Company snapshot</h2>
                <p>The key details on your account.</p>
              </div>
              <a href="#company" className="dp-link">Edit</a>
            </div>
            <div className="dp-panel-body">
              <dl className="dp-facts">
                <Detail label="Dealer name" value={show(dealer?.dealer_name)} />
                <Detail label="Dealer code" value={show(dealer?.dealer_code)} mono />
                <Detail label="Payment terms" value={show(dealer?.payment_terms)} />
                <Detail label="Dealer since" value={dealerSinceText || null} />
                <Detail label="Business address" value={cityLine || null} />
              </dl>
            </div>
          </section>

          <section className="dp-panel">
            <div className="dp-panel-head">
              <div>
                <h2>Your PSB contact</h2>
                <p>Your direct connection to our team.</p>
              </div>
              <a href="#support" className="dp-link">Details</a>
            </div>
            <div className="dp-panel-body">
              <div className="dp-contact-card">
                <strong>{psbContact?.name || "Premium Steel Buildings Inc."}</strong>
              </div>
              <div className="dp-contact-details">
                <div><span>Email</span><strong>{psbContact?.email || "--"}</strong></div>
                <div><span>Phone</span><strong className="dp-mono">{psbContact?.phone || "--"}</strong></div>
              </div>
              <p className="dp-support-note">
                For password help or account changes, contact your PSB representative and mention dealer code{" "}
                <strong className="dp-mono">{dealer?.dealer_code || "--"}</strong>.
              </p>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}
