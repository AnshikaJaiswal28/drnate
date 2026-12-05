import { createFileRoute } from '@tanstack/react-router';
import { SitePage } from '@/components/site-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/frameworks')({
  head: () => pageMetadata('The 6 Architectural Frameworks | Dr. Nate Schott', 'Customer journey, unit profitability, cash flow, talent retention, customer value, and multi-site growth frameworks, ready for AI.', ''),
  component: FrameworksPage,
});
function FrameworksPage() { return <SitePage page="frameworks"/>; }