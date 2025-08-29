
import React from "react";

interface Props {
  activeTab: number;
  setActiveTab: (i: number) => void;
}

export default function NavTabs({ activeTab, setActiveTab }: Props) {
  const tabs = [
    "Integrity Pledge",
    "Competitions",
    "Outreach Activities",
    "Other Activities",
    "Photos Enclosed",
  ];

  return (
    <div className="nav-tabs flex gap-2 rounded-br-none rounded-bl-none rounded-lg justify-center mt-4 flex-wrap">
      {tabs.map((tab, i) => (
        <button
          key={i}
          className={`px-4 py-2 rounded-md font-semibold transition 
            ${activeTab === i ? "bg-indigo-500 text-white" : "bg-gray-200 hover:bg-indigo-300"}
          `}
          onClick={() => setActiveTab(i)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
