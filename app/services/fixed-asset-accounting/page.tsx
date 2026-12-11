import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fixed Asset Reconciliation Support", "description": "The work includes reconciliation of fixed asset registers with general ledger balances, verification of asset additions, disposals, and depreciation entries.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/fixed-asset-accounting"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/fixed-asset-accounting.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fixed-asset-accounting")!; return <Landing s={s}/>}
