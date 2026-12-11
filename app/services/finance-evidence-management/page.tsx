import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Outstanding Evidence Queue Finance", "description": "The work includes organized queue of outstanding financial evidence, regular follow-ups to obtain missing documentation.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/finance-evidence-management"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/finance-evidence-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="finance-evidence-management")!; return <Landing s={s}/>}
