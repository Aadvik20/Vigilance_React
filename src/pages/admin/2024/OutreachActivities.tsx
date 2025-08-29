import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function OutreachActivities() {
  return (
    <div className="outReach">
      <div className="table-section">
        <div className="table-header bg-indigo-100 font-bold px-4 py-2 rounded-t-md">
          Table 3(a) - Involving students in Schools
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white w-[7%]">Ser. No.</TableHead>
                <TableHead className="text-white">Name of State</TableHead>
                <TableHead className="text-white">Name of city / town/ village</TableHead>
                <TableHead className="text-white">Name of school</TableHead>
                <TableHead className="text-white">Details of activities conducted (date of activities may also be mentioned)</TableHead>
                <TableHead className="text-white">No. of students involved</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1].map((num) => (
                <TableRow key={num}>
                  <TableCell>{num}</TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell></TableCell>
                <TableCell className="font-bold">Total</TableCell>
                <TableCell><Input /></TableCell>
                <TableCell><Input /></TableCell>
                <TableCell><Input /></TableCell>
                <TableCell><Input /></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="table-section mt-6">
        <div className="table-header bg-indigo-100 font-bold px-4 py-2 rounded-t-md">
          Table 3(b) - Involving students in Colleges
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white w-[7%]">Ser. No.</TableHead>
                <TableHead className="text-white">Name of State</TableHead>
                <TableHead className="text-white">Name of city / town/ village</TableHead>
                <TableHead className="text-white">Name of college</TableHead>
                <TableHead className="text-white">Details of activities conducted (date of activities may also be mentioned)</TableHead>
                <TableHead className="text-white">No. of students involved</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1, 2, 3].map((num) => (
                <TableRow key={num}>
                  <TableCell>{num}</TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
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
          Table 3(c) - Awareness Gram Sabhas
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white w-[7%]">Ser. No.</TableHead>
                <TableHead className="text-white">Name of State</TableHead>
                <TableHead className="text-white">Name of city / town/ village</TableHead>
                <TableHead className="text-white">Name of Gram Panchayat where “Awareness Gram Sabha” is held</TableHead>
                <TableHead className="text-white">Details of activities conducted (date of activites may also be mentioned)</TableHead>
                <TableHead className="text-white">No. of public /citizens participated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1, 2, 3].map((num) => (
                <TableRow key={num}>
                  <TableCell>{num}</TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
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
          Table 3(d) - Seminars/ Workshops
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-white w-[7%]">Ser. No.</TableHead>
                <TableHead className="text-white">Name of State</TableHead>
                <TableHead className="text-white">Name of city / town/ village</TableHead>
                <TableHead className="text-white">No. of seminars/ Workshops organized</TableHead>
                <TableHead className="text-white">Details of activities conducted (date of activities may also be mentioned)</TableHead>
                <TableHead className="text-white">No. of public/ citizens particiapted</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1, 2, 3].map((num) => (
                <TableRow key={num}>
                  <TableCell>{num}</TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                  <TableCell><Input /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
