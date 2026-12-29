"use client";

import { useState } from "react";
import Image from "next/image";
import dealerIcon from "@/styles/psb_dealer_icon.svg";
import "../dealerPortal.css";
import DealerErrorHost from "./DealerErrorHost";
import { routePathOf } from "@/core/routes.js";
import dealerPortalModule from "../index.js";
import dealerMasterSetupModule from "@/modules/admin/dealer-master-setup/index.js";

const ACCOUNT_NAV = [
  { key: "company", label: "Company profile" },
  { key: "contacts", label: "Contacts" },
  { key: "address", label: "Business address" },
  { key: "security", label: "Login & security" },
];

const WORKSPACE_NAV = [
  { key: "overview", label: "Overview" },
  { key: "projects", label: "Projects" },
];

// Planned sections. Shown so dealers know they are coming; not selectable yet.
const LATER_NAV = ["Quotes", "Invoices", "Documents"];

const SECTION_LABELS = {
  overview: "Overview",
  company: "Company profile",
  contacts: "Contacts",
  address: "Business address",
  security: "Login & security",
  projects: "Projects",
  support: "Contact PSB",
};

/**
 * Frame for the signed-in dealer area. `active` is the current section key and
 * `onSelect(key)` switches sections; nothing here navigates except Logout.
 */
export default function DealerShell({ dealer, username, staff = null, supportEmail = "", active, onSelect, children }) {
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch("/api/dealer/logout", { method: "POST" });
    } finally {
      // Only the dealer session is cleared; staff stay signed in to PSBUniverse.
      window.location.assign(staff
        ? routePathOf(dealerMasterSetupModule, "DealerMasterSetupPage")
        : routePathOf(dealerPortalModule, "DealerLoginPage"));
    }
  }

  const isSupport = active === "support";

  return (
    <div className="dp-app dp-layout">
      <DealerErrorHost supportEmail={supportEmail} />
      <aside className="dp-sidebar">
        <div className="dp-brand">
          <Image src={dealerIcon} alt="" className="dp-logo" />
          <div>
            <div className="dp-title">PSBUniverse</div>
            <div className="dp-subtitle">Dealer Portal</div>
          </div>
        </div>

        <div className="dp-sidebar-dealer">
          <div className="dp-sidebar-dealer-text">
            <div className="dp-who-name">{dealer?.dealer_name || "Dealer account"}</div>
            <div className="dp-who-meta">Dealer <span className="dp-chip">{dealer?.dealer_code || "--"}</span></div>
            <span className="dp-pill dp-pill-good">Active dealer</span>
          </div>
        </div>

        <nav className="dp-nav" aria-label="Workspace">
          <div className="dp-nav-title">Workspace</div>
          {WORKSPACE_NAV.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`dp-nav-item${active === item.key ? " is-active" : ""}`}
              aria-current={active === item.key ? "page" : undefined}
              onClick={() => onSelect?.(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <nav className="dp-nav" aria-label="Account sections">
          <div className="dp-nav-title">Account</div>
          {ACCOUNT_NAV.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`dp-nav-item${active === item.key ? " is-active" : ""}`}
              aria-current={active === item.key ? "page" : undefined}
              onClick={() => onSelect?.(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <nav className="dp-nav" aria-label="Business">
          <div className="dp-nav-title">Business</div>
          {LATER_NAV.map((label) => (
            <span key={label} className="dp-nav-item is-later">
              {label} <span className="dp-nav-tag">Locked</span>
            </span>
          ))}
        </nav>

        <nav className="dp-nav" aria-label="Help">
          <div className="dp-nav-title">Help</div>
          <button
            type="button"
            className={`dp-nav-item${isSupport ? " is-active" : ""}`}
            aria-current={isSupport ? "page" : undefined}
            onClick={() => onSelect?.("support")}
          >
            Contact PSB
          </button>
        </nav>

        <div className="dp-sidebar-foot">
          <div className="dp-who-meta">Signed in as <span className="dp-mono">{username}</span></div>
          <button type="button" className="dp-logout" onClick={handleLogout} disabled={signingOut}>
            {signingOut ? "Signing out..." : staff ? "Exit to Dealer Master" : "Logout"}
          </button>
          <div className="dp-sidebar-note">Premium Steel Buildings Inc.</div>
        </div>
      </aside>

      <div className="dp-main dp-content">
        <header className="dp-topbar">
          <div className="dp-crumbs">
            <span>Dealer Portal</span>
            <span aria-hidden="true">›</span>
            <strong>{SECTION_LABELS[active] || "Overview"}</strong>
          </div>
          <div className="dp-top-actions">
            <button type="button" className="dp-help-link" onClick={() => onSelect?.("support")}>
              Need help?
            </button>
            <span className="dp-top-divider" aria-hidden="true" />
            <span className="dp-top-username">{username}</span>
          </div>
        </header>
        {staff ? (
          <div className="dp-staff-bar" role="status">
            <span>
              <strong>PSB staff view.</strong> You{staff.name ? ` (${staff.name})` : ""} are signed in as {dealer?.dealer_name || "this dealer"}. Changes are saved to this dealer&apos;s account.
            </span>
            <button type="button" className="dp-btn" onClick={handleLogout} disabled={signingOut}>
              {signingOut ? "Exiting..." : "Exit to Dealer Master"}
            </button>
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}
