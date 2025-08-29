import { Input } from "@/components/ui/input";

export default function Organization() {
    return (
        <div className="table-section mt-6">
            <div className="overflow-x-auto rounded-lg">
                <div className="section-header">
                    <div className="activity2025">
                        <div className="section-title">Activity Report Format on Vigilance Awareness Week-2024 </div>
                        <div className="section-title">Annexure - D</div>
                    </div>
                </div>

                <div className="org-info">
                    <label>Name of the Organization:</label>
                    <Input type="text" id="org-name" name="org-name" placeholder="Enter your organization name" />
                </div>
            </div>
        </div>
    );
}