"use client";

import { useState, useEffect } from "react";
import { useCampaigns } from "../../context/CampaignContext";

interface CampaignModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CampaignModal({
  open,
  onClose,
}: CampaignModalProps) {
  const {
  addCampaign,
  updateCampaign,
  selectedCampaign,
  setSelectedCampaign,
} = useCampaigns();

  const [brand, setBrand] = useState("");
  const [creator, setCreator] = useState("");
  const [campaignName, setCampaignName] = useState("");
  const [deliverable, setDeliverable] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Negotiation");

  useEffect(() => {
  if (!selectedCampaign) {
    return;
  }

  setBrand(selectedCampaign.brand);
  setCreator(selectedCampaign.creator);
  setCampaignName(selectedCampaign.campaign);
  setDeliverable(selectedCampaign.deliverable);
  setAmount(selectedCampaign.amount.toString());
  setStatus(selectedCampaign.status);
}, [selectedCampaign]);

  if (!open) return null;

  function handleCreate() {
  if (selectedCampaign) {
    updateCampaign({
      ...selectedCampaign,
      brand,
      creator,
      campaign: campaignName,
      deliverable,
      amount: Number(amount),
      status,
    });
  } else {
    addCampaign({
      id: crypto.randomUUID(),
      brand,
      creator,
      campaign: campaignName,
      deliverable,
      amount: Number(amount),
      status,
      lastActivity: "Just now",
      timeline: [],
    });
  }

  setBrand("");
  setCreator("");
  setCampaignName("");
  setDeliverable("");
  setAmount("");
  setStatus("Negotiation");

  setSelectedCampaign(null);

  onClose();
}

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-[620px] rounded-3xl bg-white p-8 shadow-2xl">

        <h2 className="text-3xl font-bold">
  {selectedCampaign
    ? "Edit Campaign"
    : "Create Campaign"}
</h2>

        <p className="mt-2 text-neutral-500">
  {selectedCampaign
    ? "Update the campaign details."
    : "Add a new creator campaign to your workspace."}
</p>

        <div className="mt-8 grid gap-5">

          <input
            placeholder="Brand"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="rounded-xl border border-neutral-300 p-3 outline-none focus:border-black"
          />

          <input
            placeholder="Creator"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            className="rounded-xl border border-neutral-300 p-3 outline-none focus:border-black"
          />

          <input
            placeholder="Campaign Name"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            className="rounded-xl border border-neutral-300 p-3 outline-none focus:border-black"
          />

          <input
            placeholder="Deliverable"
            value={deliverable}
            onChange={(e) => setDeliverable(e.target.value)}
            className="rounded-xl border border-neutral-300 p-3 outline-none focus:border-black"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="rounded-xl border border-neutral-300 p-3 outline-none focus:border-black"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-neutral-300 p-3 outline-none focus:border-black"
          >
            <option>Negotiation</option>
            <option>Approved</option>
            <option>Pending Invoice</option>
          </select>

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl border border-neutral-300 px-5 py-3"
          >
            Cancel
          </button>

          <button
           onClick={handleCreate}
           className="rounded-xl bg-black px-5 py-3 text-white"
            >
           {selectedCampaign
           ? "Save Changes"
           : "Create Campaign"}
          </button>

        </div>

      </div>
    </div>
  );
}