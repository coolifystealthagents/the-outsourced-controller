import type { Metadata } from "next";
import Experience from "./_design/Experience";
export const metadata: Metadata = {"title": "Finance operations support", "description": "Organized schedules, traceable records, and thoughtful follow-through for your finance team. Operational support that makes the work ready for review, with judgment kept where it belongs.", "alternates": {"canonical": "/"}};
export default function Page(){return <><span hidden data-typography-page="home" /><Experience/></>}
