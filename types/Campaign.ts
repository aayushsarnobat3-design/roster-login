export interface TimelineEvent {
  sender: "TM" | "Brand";
  offer: number;
}

export interface Campaign {
  id: string;
  brand: string;
  creator: string;
  campaign: string;
  deliverable: string;
  amount: number;
  status: string;
  lastActivity: string;
  timeline: TimelineEvent[];
}