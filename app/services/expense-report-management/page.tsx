import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Expense Report Review and Validation", "description": "The work includes thorough review of submitted expense reports for policy compliance, validation of receipts and supporting documentation.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/expense-report-management"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/expense-report-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="expense-report-management")!; return <Landing s={s}/>}
