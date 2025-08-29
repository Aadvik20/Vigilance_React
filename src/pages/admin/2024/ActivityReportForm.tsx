import { useState } from "react";
import Header from "../common/Header";
import NavTabs from "../NavTabs";
import IntegrityPledge from "../IntegrityPledge";
import Competitions from "../Competitions";
import OutreachActivities from "../OutreachActivities";
import OtherActivities from "../OtherActivities";
import PhotosEnclosed from "../PhotosEnclosed";
import SignatureSection from "../common/SignatureSection";

export default function ActivityReportForm() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="container max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl">
      <Header />
      <div className="form-container p-6">
        <div className="mb-4">
          <label className="font-bold block mb-2">Name of the Organization:</label>
          <input
            type="text"
            className="w-full border p-3 rounded-lg"
            placeholder="Enter your organization name"
          />
        </div>

        <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="mt-6">
          {activeTab === 0 && <IntegrityPledge />}
          {activeTab === 1 && <Competitions />}
          {activeTab === 2 && <OutreachActivities />}
          {activeTab === 3 && <OtherActivities />}
          {activeTab === 4 && <PhotosEnclosed />}
        </div>

        <SignatureSection />

        <div className="button-group flex justify-center gap-4 mt-6">
          <button className="bg-indigo-500 text-white px-6 py-3 rounded-full hover:bg-indigo-600">
            Save Form
          </button>
          <button className="bg-gray-300 px-6 py-3 rounded-full hover:bg-gray-400">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
