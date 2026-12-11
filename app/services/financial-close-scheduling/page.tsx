import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Close Calendar Management Tools Support", "description": "The work includes creation and maintenance of detailed close calendars, regular updates and reminders for key milestones.", "alternates": {"canonical": "https://theoutsourcedcontroller.com/services/financial-close-scheduling"}, "openGraph": {"images": ["https://theoutsourcedcontroller.com/service-photos/financial-close-scheduling.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="financial-close-scheduling")!; return <Landing s={s}/>}
