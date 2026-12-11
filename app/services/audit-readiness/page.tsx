import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Audit Preparation and Support", "description": "The work includes preparation of finance documentation required for audits, coordination and support during audit processes.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/audit-readiness"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/audit-readiness.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="audit-readiness")!; return <Landing s={s}/>}
