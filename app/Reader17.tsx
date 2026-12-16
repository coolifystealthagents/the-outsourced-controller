"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/accounts-payable-controls-support", "/services/finance-process-documentation", "/services/month-end-close-coordination", "/services/reconciliation-workflow-support", "/services/management-reporting-support", "/services/accounts-receivable-operations", "/services/budget-forecast-coordination", "/services/cash-visibility-support"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
