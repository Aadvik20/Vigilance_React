import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { Table1Disposal } from "./Table1Disposal"
import { Table2FsaSsaDi } from "./Table2FsaSsaDi"
import { Table3Systemic } from "./Table3Systemic"
import { Table4Training } from "./Table4Training"
import { Table5Outreach } from "./Table5Outreach"
import { Table6Grievance } from "./Table6Grievance"
import { Table7IntegrityPledge } from "./Table7IntegrityPledge"
import { Table8Etools } from "./Table8Etools"
import { Table9Digital } from "./Table9Digital"
import Organization from "../common/organization"
import SignatureSection from "../common/SignatureSection"
import Header from "../common/Header"

const tabs = [
  { label: "Table 1", component: <Table1Disposal /> },
  { label: "Table 2", component: <Table2FsaSsaDi /> },
  { label: "Table 3", component: <Table3Systemic /> },
  { label: "Table 4", component: <Table4Training /> },
  { label: "Table 5", component: <Table5Outreach /> },
  { label: "Table 6", component: <Table6Grievance /> },
  { label: "Table 7", component: <Table7IntegrityPledge /> },
  { label: "Table 8", component: <Table8Etools /> },
  { label: "Table 9", component: <Table9Digital /> },
]

export function VawForm2025() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="p-6" style={{ margin: "1rem 3rem", boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)", borderRadius: "20px" }}>
      <div className="w-full">
        <Header />

      <Organization />

        <div className="flex flex-wrap gap-2 mt-6 mb-6">
          {tabs.map((tab, i) => (
            <Button
              key={i}
              variant={activeIndex === i ? "default" : "outline"}
              onClick={() => setActiveIndex(i)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="rounded-xl shadow-lg border p-6">
          {tabs[activeIndex].component}
        </div>

       <SignatureSection />

        <div className="mt-6 flex justify-end">
          <Button>Submit</Button>
        </div>
      </div>
    </div>
  )
}
