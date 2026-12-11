import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Review Status Tracking in Finance", "description": "The work includes centralized tracking system for finance review statuses, regular updates and alerts on pending approvals.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/finance-review-tracking"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/finance-review-tracking.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="finance-review-tracking")!; return <Landing s={s}/>}
