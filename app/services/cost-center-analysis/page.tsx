import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Cost Center Reporting Assistance", "description": "The work includes detailed cost center reports highlighting expense allocations, budget variance analysis for each cost center.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/cost-center-analysis"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/cost-center-analysis.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="cost-center-analysis")!; return <Landing s={s}/>}
