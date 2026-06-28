import { Campaign } from "../types/Campaign";

export const campaigns: Campaign[] = [
  {
    id: "cmp_001",
    brand: "boAt",
    creator: "Rahul Sharma",
    campaign: "Summer Launch Reel",
    deliverable: "Instagram Reel",
    amount: 80000,
    status: "Negotiation",
    lastActivity: "2 min ago",

    timeline: [
      {
        sender: "TM",
        offer: 75000,
      },
      {
        sender: "Brand",
        offer: 70000,
      },
      {
        sender: "TM",
        offer: 80000,
      },
    ],
  },

  {
    id: "cmp_002",
    brand: "Nike",
    creator: "Ananya Patel",
    campaign: "Running Shoes Launch",
    deliverable: "YouTube Integration",
    amount: 120000,
    status: "Approved",
    lastActivity: "18 min ago",

    timeline: [
      {
        sender: "Brand",
        offer: 100000,
      },
      {
        sender: "TM",
        offer: 120000,
      },
    ],
  },

  {
    id: "cmp_003",
    brand: "Samsung",
    creator: "Rohan Gupta",
    campaign: "Galaxy Fold Campaign",
    deliverable: "Instagram Story + Reel",
    amount: 95000,
    status: "Pending Invoice",
    lastActivity: "1 hr ago",

    timeline: [
      {
        sender: "TM",
        offer: 95000,
      },
    ],
  },
];