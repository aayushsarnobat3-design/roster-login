"use client";

import { Bell, Search, Plus } from "lucide-react";
import { useDashboard } from "../../context/DashboardContext";

interface TopNavbarProps {
  onNewCampaign: () => void;
}

export default function TopNavbar({
  onNewCampaign,
}: TopNavbarProps) {
  const {
    searchQuery,
    setSearchQuery,
  } = useDashboard();

  console.log("TopNavbar:", searchQuery);

  return (
    <header className="h-20 bg-white border-b border-neutral-200 flex items-center justify-between px-8">

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
        />

        <input
          placeholder="Search campaigns..."
          value={searchQuery}
          onChange={(e) =>
            setSearchQuery(e.target.value)
          }
          className="w-96 rounded-xl border border-neutral-200 bg-neutral-50 pl-11 pr-4 py-3 outline-none focus:border-neutral-900 transition"
        />

      </div>

      <div className="flex items-center gap-4">

        <button
          onClick={onNewCampaign}
          className="flex items-center gap-2 rounded-xl bg-neutral-900 text-white px-5 py-3 hover:opacity-90 transition"
        >
          <Plus size={18} />
          New Campaign
        </button>

        <button className="w-11 h-11 rounded-xl bg-neutral-100 flex items-center justify-center">
          <Bell size={18} />
        </button>

        <div className="w-11 h-11 rounded-full bg-neutral-900 text-white flex items-center justify-center font-semibold">
          S
        </div>

      </div>

    </header>
  );
}