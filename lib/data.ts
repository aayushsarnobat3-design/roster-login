import type { FloatCardData, LifecycleStep } from "./types";

export const FLOAT_CARDS: FloatCardData[] = [
  {
    id: "fc1",
    label: "Boat Campaign",
    title: "Counter offer sent",
    value: "₹80,000",
    sub: "Brand counter • 2 mins ago",
    badge: "Negotiating",
    badgeVariant: "amber",
    rotation: -2,
    style: { top: "12%", left: "52%" },
  },
  {
    id: "fc2",
    label: "Deal Locked",
    value: "₹85,000",
    sub: "Creator: Rahul Sharma",
    badge: "Approved",
    badgeVariant: "green",
    rotation: 1.5,
    style: { top: "38%", left: "64%", width: "190px" },
  },
  {
    id: "fc3",
    label: "AI Summary",
    body: "Brand approved revised deliverables. Final reel to go live Friday.",
    badge: "Summarised",
    badgeVariant: "indigo",
    rotation: -1,
    style: { top: "62%", left: "56%", width: "210px" },
  },
  {
    id: "fc4",
    label: "Invoice Received",
    value: "₹1,20,000",
    sub: "Pending Review",
    badge: "Awaiting",
    badgeVariant: "amber",
    rotation: 2,
    style: { top: "80%", left: "42%", width: "185px" },
  },
];

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  { id: "brief", label: "Brief" },
  { id: "negotiation", label: "Negotiation" },
  { id: "approval", label: "Approval" },
  { id: "execution", label: "Execution" },
  { id: "invoice", label: "Invoice" },
  { id: "payment", label: "Payment" },
];
