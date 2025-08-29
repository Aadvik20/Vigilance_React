import React, { useState } from "react";
import Header from "../common/Header";
import Competitions from "./Competitions";
import NavTabs from "./NavTabs";
import IntegrityPledge from "./IntegrityPledge";
import OutreachActivities from "./OutreachActivities";
import OtherActivities from "./OtherActivities";
import PhotosEnclosed from "./PhotosEnclosed";
import SignatureSection from "../common/SignatureSection";
import Organization from "../common/organization";

const VawForm = () => {
    const [activeTab, setActiveTab] = useState(0);
    return (
        <>
            <div className="p-6" style={{ margin: "1rem 3rem", boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)", borderRadius: "20px" }}>
                <Header />
                <Organization />
                <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                <div className="rounded-xl shadow-lg border p-6">
                    {activeTab === 0 && <IntegrityPledge />}
                    {activeTab === 1 && <Competitions />}
                    {activeTab === 2 && <OutreachActivities />}
                    {activeTab === 3 && <OtherActivities />}
                    {activeTab === 4 && <PhotosEnclosed />}
                </div>

                <SignatureSection />
            </div>



        </>
    )
}

export default VawForm;