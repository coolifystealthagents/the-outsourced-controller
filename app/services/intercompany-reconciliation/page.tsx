import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Intercompany Transaction Coordination", "description": "The work includes review and matching of intercompany transactions across entities, resolution of discrepancies and reconciliation differences.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/intercompany-reconciliation"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/intercompany-reconciliation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="intercompany-reconciliation")!; return <Landing s={s}/>}
