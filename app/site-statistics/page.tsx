import Link from "next/link";
import { PageFrame, InfoBlock } from "@/components/marketing";

const metrics = [
  ["Total page views", "How many pages were opened, including repeat views."],
  ["Unique visitors", "Estimated distinct visitors during the selected reporting period."],
  ["Top pages", "Which website pages receive the most visits."],
  ["Traffic sources", "Where visitors came from: search, direct visits, referrals and campaigns when available."],
  ["Countries & regions", "Visitor geography at an aggregated country/region level."],
  ["Devices & browsers", "Mobile, desktop, tablet, browser and operating-system breakdowns."],
];

export const metadata = {
  title: "Website Statistics & Visitor Analytics",
  description: "Website traffic, page views, visitor geography, devices and performance reporting for VAAAV NATURAL FPCL.",
};

export default function SiteStatisticsPage() {
  return (
    <PageFrame
      eyebrow="WEBSITE PERFORMANCE"
      title="Website Statistics & Visitor Analytics"
      lead="Understand how visitors discover VAAAV NATURAL FPCL, which pages they explore, and how the website performs across devices and locations."
    >
      <div className="stats-intro">
        <div>
          <span className="stats-status"><i /> WEB ANALYTICS ENABLED</span>
          <h2>Live traffic reporting</h2>
          <p>Vercel Web Analytics has been switched on for this website. Once the updated website is deployed, page-view and visitor events can be collected and viewed in the secure Vercel project dashboard.</p>
          <a className="stats-primary" href="https://vercel.com/dashboard" target="_blank" rel="noreferrer">Open Analytics Dashboard ↗</a>
          <small>Sign in with the Vercel account that manages the VAAAV website, open the <b>com</b> project, and select <b>Analytics</b>.</small>
        </div>
        <div className="stats-side">
          <b>Reporting coverage</b>
          <span>All public website pages</span>
          <span>Mobile, tablet and desktop</span>
          <span>Traffic sources and geography</span>
          <span>Page popularity and trends</span>
        </div>
      </div>
      <div className="stats-section-head">
        <span className="eyebrow dark"><i /> WHAT YOU CAN MEASURE</span>
        <h2>Visitor insights</h2>
        <p>Use the reporting dashboard to review these traffic indicators over the available date ranges.</p>
      </div>
      <div className="stats-grid">
        {metrics.map(([title, description], index) => (
          <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>
        ))}
      </div>
      <div className="stats-section-head">
        <span className="eyebrow dark"><i /> MORE WEBSITE HEALTH CHECKS</span>
        <h2>Performance & engagement</h2>
      </div>
      <div className="stats-extra-grid">
        <InfoBlock title="Page performance">Review loading and user-experience indicators through Vercel’s performance tools when enabled for the project.</InfoBlock>
        <InfoBlock title="Enquiry activity">Website traffic reporting is separate from business enquiries. Enquiry submissions continue to be managed through the website’s enquiry workflows.</InfoBlock>
        <InfoBlock title="Privacy-conscious reporting">Analytics provides aggregated visitor insights. It is not a tool to identify a named individual or reveal a visitor’s private contact details.</InfoBlock>
      </div>
      <div className="stats-note">
        <b>Important reporting note</b>
        <p>Analytics starts collecting after tracking is deployed and visitors begin browsing. Earlier visits are not backfilled, so historical totals from before activation may not appear. The dashboard may take some time to show the first data.</p>
      </div>
      <p className="stats-back"><Link href="/">← Back to VAAAV NATURAL FPCL website</Link></p>
    </PageFrame>
  );
}
