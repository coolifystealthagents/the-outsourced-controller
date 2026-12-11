import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Finance Assistant Services", "description": "The work includes handling routine finance tasks such as data entry and invoice processing, providing administrative support including scheduling and correspondence.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/virtual-finance-assistant"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/virtual-finance-assistant.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-finance-assistant")!; return <Landing s={s}/>}
