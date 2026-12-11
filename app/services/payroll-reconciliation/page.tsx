import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Payroll Reconciliation Support", "description": "The work includes reconciliation of payroll data against financial records, identification and resolution of discrepancies.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/payroll-reconciliation"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/payroll-reconciliation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="payroll-reconciliation")!; return <Landing s={s}/>}
