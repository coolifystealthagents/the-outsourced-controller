import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Tax Provision Preparation Assistance", "description": "The work includes assistance in gathering and organizing tax-related financial data, preparation of tax provision schedules in compliance with accounting standards.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/tax-provision-support"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/tax-provision-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="tax-provision-support")!; return <Landing s={s}/>}
