import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Financial Schedule Organization", "description": "The work includes structured financial schedules aligned with reporting timelines, regular updates and maintenance of schedule accuracy.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/financial-schedule-management"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/financial-schedule-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="financial-schedule-management")!; return <Landing s={s}/>}
