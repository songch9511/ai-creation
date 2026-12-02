export function PricingPlans() {
  return (
    <div className="pricing-offer">
      <div className="pricing-plans">
        <article className="pricing-plan">
          <h3>Monthly</h3>
          <p className="pricing-plan-intro">Keep it flexible.</p>
          <p className="pricing-comparison">Billed once a month</p>
          <p className="pricing-amount">$9.99<span> / month</span></p>
          <p className="pricing-billing">Per account. Cancel before your next renewal.</p>
          <a className="button pricing-button-outline" href="https://api.taskforcelabs.dev/billing">Choose monthly</a>
        </article>
        <article className="pricing-plan pricing-plan-annual">
          <div className="pricing-plan-heading"><h3>Yearly</h3><span className="pricing-saving">Save 15%</span></div>
          <p className="pricing-plan-intro">A year of keeping up.</p>
          <p className="pricing-comparison"><span className="sr-only">Twelve monthly payments: </span><s>$119.88</s><span> when paid monthly</span></p>
          <p className="pricing-amount">$101.90<span> / year</span></p>
          <p className="pricing-billing">Per account. One annual payment, about $8.49/month.</p>
          <a className="button" href="https://api.taskforcelabs.dev/billing">Choose yearly</a>
        </article>
      </div>
      <div className="pricing-included">
        <p>Included with either plan</p>
        <ul>
          <li><strong>Work context, kept together</strong><span>Save tasks, notes, and the source quotes behind them.</span></li>
          <li><strong>Connected tools</strong><span>Connect Notion and other available services to bring your work together.</span></li>
          <li><strong>AI task discovery</strong><span>Find your commitments and track changes with evidence.</span></li>
          <li><strong>AI handoff</strong><span>Prepare a task and its context for your AI tool.</span></li>
        </ul>
      </div>
      <p className="pricing-disclosure">Both plans include $3 of AI processing per UTC calendar month. AI pauses at the limit; there are no automatic overage charges. Some integrations are still in limited beta. Check Connections in the app for availability. Source text is retained for 90 days; see the <a href="/en/privacy">privacy policy</a> for retention details.</p>
      <p className="pricing-disclosure">USD, plus applicable tax. Payment starts immediately at checkout, including during a trial. Subscriptions renew until cancelled. Use the same Google account as your Mac app.</p>
    </div>
  );
}

export function LandingPricing() {
  return (
    <section id="pricing" className="landing-pricing" aria-labelledby="pricing-title">
      <div className="pricing-heading">
        <h2 id="pricing-title">Keep your work<br />in view.</h2>
        <div><p>Try Taskforce free for 7 days.<br />Then choose the plan that works for you.</p><a className="pricing-text-link" href="/en/download">Start your free Mac trial</a><span className="pricing-trial-note">No card needed for the trial. Payment details are required to subscribe.</span></div>
      </div>
      <PricingPlans />
      <p className="pricing-more">Your trial starts with your first successful source sync and includes $1 of AI processing. <a href="/en/pricing">See trial, usage, and billing details</a></p>
    </section>
  );
}
