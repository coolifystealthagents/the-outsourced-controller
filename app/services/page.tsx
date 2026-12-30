import ServiceOverview from "./ServiceOverview";
import type { Metadata } from "next";
import {People} from "../_design/Experience.directory";

export const metadata: Metadata = {"title": "The work behind a well-prepared close.", "description": "Explore finance support services, from reconciliations and reporting preparation to budgets and close coordination. Explore exactly what gets prepared and what your finance reviewer approves.", "alternates": {"canonical": "/services"}};

export default function ServicesPage() {
  return <><span hidden data-typography-page="services" /><ServiceOverview extra={<div className="ad-page ad-controller"><People/></div>}/></>;
}
