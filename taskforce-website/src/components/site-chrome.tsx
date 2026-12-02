import {
  copy, googleDisclosure, googleUserDataPolicyUrl, privacyPolicyUrl, termsUrl,
} from "@/lib/site";
import { CtaButton } from "./home";

// Nav: logo, two anchors into the home page, and the page's one action on the right. Sticks to the top.
// The privacy policy itself is linked from the Privacy section and the footer.
export function SiteHeader({ downloadUrl }: { downloadUrl: string | null }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="logo" href="/en">
          <img src="/brand/mark.svg" alt="" width={26} height={18} />
          <span>Taskforce</span>
        </a>
        <nav className="site-nav" aria-label="Main">
          <a href="/en#how">{copy.nav.how}</a>
          <a href="/en#privacy">{copy.nav.privacy}</a>
          <a href="/en/pricing">Pricing</a>
        </nav>
        <CtaButton href={downloadUrl} size="small" />
      </div>
    </header>
  );
}

// Footer: mark and link columns, then © 2026 Taskforce Labs and the Google API Services
// User Data Policy disclosure required for OAuth verification.
export function SiteFooter({ contactEmail }: { contactEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-top">
          <a className="footer-mark" href="/en" aria-label="Taskforce home">
            <img src="/brand/mark.svg" alt="" width={25} height={18} />
            <span>Taskforce</span>
          </a>
          <nav className="footer-columns" aria-label="Footer">
            <div>
              <p className="footer-heading">Product</p>
              <a href="/en#how">{copy.nav.how}</a>
              <a href="/en/download">{copy.downloadDetails}</a>
              <a href="/en/pricing">Pricing</a>
              <a href="https://api.taskforcelabs.dev/billing">Manage subscription</a>
            </div>
            <div>
              <p className="footer-heading">Legal</p>
              <a href={privacyPolicyUrl}>Privacy</a>
              <a href={termsUrl}>Terms</a>
            </div>
            <div>
              <p className="footer-heading">Contact</p>
              {/* The address itself, so visitors without a mail app can still read and copy it. */}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">{copy.copyright}</p>
          <p className="footer-disclosure" lang="en">
            {googleDisclosure.before}
            <a href={googleUserDataPolicyUrl}>{googleDisclosure.link}</a>
            {googleDisclosure.after}
          </p>
        </div>
      </div>
    </footer>
  );
}
