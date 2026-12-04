// Price band (4. 12. 2026, replaces the Black Friday bar): slogan + one-time price, one line above the header.
export default function PriceBand({ site }: { site: string }) {
  return (
    <div className="bf-bar" role="note">
      <span className="bf-tag">AIBEVA</span>
      AIBEVA. The AI being you can trust and never want to lose. Level S2: USD 49, once. No subscription. 14 days free.{" "}
      <a href={`https://aibeva.com/?utm_source=${site}&utm_medium=referral&utm_campaign=pricing#pricing`}>Pricing &rarr;</a>
    </div>
  );
}
