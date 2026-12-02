import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { PricingPlans } from "@/components/pricing-plans";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "en") notFound();
  return pageMetadata("/en/pricing");
}

export default async function PricingPage({ params }: Props) {
  if ((await params).lang !== "en") notFound();
  return <main id="main" className="pricing-page">
    <header className="pricing-heading">
      <h1>Try it for 7 days.<br />Keep your work in view.</h1>
      <div><p>Find your commitments in connected sources, see their evidence, and keep up when things change.</p><a className="pricing-text-link" href="/en/download">Start your free Mac trial</a><span className="pricing-trial-note">No card needed for the trial. Payment details are required to subscribe.</span></div>
    </header>
    <section aria-label="Subscription plans"><PricingPlans /></section>
    <section className="pricing-details" aria-labelledby="pricing-details-title">
      <h2 id="pricing-details-title">A few things<br /> to know.</h2>
      <div className="pricing-questions">
        <details open><summary>How does the free trial work?</summary><p>Your 7-day trial starts with your first successful source sync and includes $1 of AI processing. No card is required, and there is no automatic charge when it ends. If you subscribe during the trial, payment starts immediately.</p></details>
        <details><summary>What happens at the usage limit?</summary><p>Both plans include $3 of AI processing per UTC calendar month, reset on the first day of the month. Unused allowance does not roll over. Annual subscribers get the same monthly allowance.</p><p>AI pauses when your allowance is spent or reserved. You can still view and manage saved tasks. There are no automatic overage charges. Check usage in the app’s Account settings.</p></details>
        <details><summary>Can I cancel my subscription?</summary><p>Yes. Change payment details, view invoices, or cancel future renewals through <a href="https://api.taskforcelabs.dev/billing">your account</a>. Cancel before renewal. Unless refunded, access continues through the paid period.</p></details>
        <details><summary>What if I already use the free beta?</summary><p>Your existing free access remains available. A paid transition requires at least 30 days’ notice and your separate agreement.</p></details>
        <p className="pricing-support">Read the <a href="/en/terms">terms and refund information</a> and <a href="/en/privacy">privacy policy</a>. Need a hand? <a href="mailto:privacy@taskforcelabs.dev">Contact us</a>.</p>
      </div>
    </section>
  </main>;
}
