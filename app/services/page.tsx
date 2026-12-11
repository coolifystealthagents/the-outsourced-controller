import {Catalog} from './ServiceCollection';
import type { Metadata } from "next";
import Experience from "../_design/Experience.directory";
export const metadata: Metadata = {"title": "The work behind a well-prepared close.", "description": "our finance support services, from reconciliations and reporting preparation to budgets and close coordination. Explore exactly what gets prepared and what your finance reviewer approves.", "alternates": {"canonical": "/services"}};
export default function Page(){return <><Experience services/><></></>}
