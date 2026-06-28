"use client";

import { useCampaigns } from "../../context/CampaignContext";
import {
  ReactNode,
  useState,
  useEffect,
} from "react";

import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

import CampaignModal from "../dashboard/CampaignModal";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({
  children,
}: AppLayoutProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
  selectedCampaign,
  setSelectedCampaign,
} = useCampaigns();

useEffect(() => {
  if (selectedCampaign) {
    setIsModalOpen(true);
  }
}, [selectedCampaign]);

  return (
    <>
      <div className="flex h-screen bg-[#F7F4EE]">
        <Sidebar />

        <main className="flex flex-1 flex-col">
          <TopNavbar
            onNewCampaign={() => setIsModalOpen(true)}
          />

          <div className="flex-1 overflow-y-auto p-8">
            {children}
          </div>
        </main>
      </div>

      <CampaignModal
  open={isModalOpen}
  onClose={() => {
    setIsModalOpen(false);
    setSelectedCampaign(null);
  }}
/>
    </>
  );
}