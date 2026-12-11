import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Financial Record Traceability", "description": "The work includes implementation of audit trail documentation processes, regular monitoring and updating of audit trails.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/audit-trail-management"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/audit-trail-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="audit-trail-management")!; return <Landing s={s}/>}
