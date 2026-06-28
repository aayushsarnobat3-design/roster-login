"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import { Campaign } from "../types/Campaign";
import { campaigns as initialCampaigns } from "../lib/mockData";

interface CampaignContextType {
  campaigns: Campaign[];

  selectedCampaign: Campaign | null;

  setSelectedCampaign: (
    campaign: Campaign | null
  ) => void;

  addCampaign: (campaign: Campaign) => void;

  updateCampaign: (campaign: Campaign) => void;

  deleteCampaign: (id: string) => void;
}

const CampaignContext = createContext<CampaignContextType | undefined>(
  undefined
);

export function CampaignProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [campaigns, setCampaigns] =
    useState<Campaign[]>(initialCampaigns);
const [
  selectedCampaign,
  setSelectedCampaign,
] = useState<Campaign | null>(null);


  // Load campaigns from localStorage once after mount
  useEffect(() => {
    const storedCampaigns =
      localStorage.getItem("campaigns");

    if (storedCampaigns) {
      setCampaigns(JSON.parse(storedCampaigns));
    }
  }, []);

  // Save campaigns whenever they change
  useEffect(() => {
    localStorage.setItem(
      "campaigns",
      JSON.stringify(campaigns)
    );
  }, [campaigns]);

  function addCampaign(campaign: Campaign) {
    setCampaigns((prev) => [...prev, campaign]);
  }

  function updateCampaign(updated: Campaign) {
    setCampaigns((prev) =>
      prev.map((campaign) =>
        campaign.id === updated.id ? updated : campaign
      )
    );
  }

  function deleteCampaign(id: string) {
    setCampaigns((prev) =>
      prev.filter((campaign) => campaign.id !== id)
    );
  }

  return (
    <CampaignContext.Provider
      value={{
  campaigns,

  selectedCampaign,
  setSelectedCampaign,

  addCampaign,
  updateCampaign,
  deleteCampaign,
}}
    >
      {children}
    </CampaignContext.Provider>
  );
}

export function useCampaigns() {
  const context = useContext(CampaignContext);

  if (!context) {
    throw new Error(
      "useCampaigns must be used inside CampaignProvider."
    );
  }

  return context;
}