import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const activities = [
  { id: 1, name: "Display of Banners/ Posters etc" },
  { id: 2, name: "No. of grievance redressal camps held" },
  { id: 3, name: "Use of Social Media" },
]

export default function OtherActivities() {
  return (
    <div className="table-section">
      <div className="table-header bg-indigo-100 font-bold px-4 py-2 rounded-t-md">
        Table 4 - OTHER ACTIVITIES
      </div>
      <div className="table-responsive overflow-x-auto">
        <Table className="form-table">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[8%] text-white">Ser. No.</TableHead>
              <TableHead className="w-[40%] text-white">Activities</TableHead>
              <TableHead className="text-white">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell>{activity.id}</TableCell>
                <TableCell>{activity.name}</TableCell>
                <TableCell>
                  <Input type="text" placeholder="Enter details" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
