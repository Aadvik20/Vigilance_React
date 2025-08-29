import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const activities = [
  { id: 1, name: "Distribution of Paimphlets/ Banners" },
  { id: 2, name: "Conduct of Workshop/ Sensitization programmes" },
  { id: 3, name: "Issue of Journal/ Newsletter" },
  { id: 4, name: "Any other activities" }
]

export default function Competitions() {
  return (
    <div className="">
      <div className="table-section">
        <div className="table-header bg-indigo-100 font-bold px-4 py-2 rounded-t-md">
          Table 2(a) - Conduct of competitions
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white w-[7%]">Ser. No.</TableHead>
                <TableHead className="text-white">Name of State</TableHead>
                <TableHead className="text-white">City/ Place</TableHead>
                <TableHead className="text-white">Specify program (Debate/ Elocution/ Panel Discussion etc.)</TableHead>
                <TableHead className="text-white">No. of participants</TableHead>
                <TableHead className="text-white">Remarks</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1, 2, 3].map((num) => (
                <TableRow key={num}>
                  <TableCell>{num}</TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input placeholder="" /></TableCell>
                  <TableCell>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selected" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes"> Yes</SelectItem>
                        <SelectItem value="no"> No</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="table-section mt-6">
        <div className="table-header bg-indigo-100 font-bold px-4 py-2 rounded-t-md">
          Table 2(b) -  Other Activities
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white w-[7%]">Ser. No.</TableHead>
                <TableHead className="text-white">Activities</TableHead>
                <TableHead className="text-white">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
                {activities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell>{activity.id}</TableCell>
                    <TableCell>{activity.name}</TableCell>
                    <TableCell>
                      <Input type="text" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
          </Table>
        </div>
      </div>
    </div>



  );
}
