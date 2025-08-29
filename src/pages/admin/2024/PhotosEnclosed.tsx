import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function PhotosEnclosed() {
  return (
    <div className="table-section">
      <div className="table-header bg-indigo-100 font-bold px-4 py-2 rounded-t-md">
        Table 5 - DETAILS OF PHOTOS ENCLOSED
      </div>
      <div className="table-responsive overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-white">Ser. No.</TableHead>
              <TableHead className="text-white">Name of the activities held</TableHead>
              <TableHead className="text-white">No. of Photos</TableHead>
              <TableHead className="text-white">Whether photos are sent in soft copy or hard copy</TableHead>
              <TableHead className="text-white">If in soft copy, number of CDs attached</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3].map((num) => (
              <TableRow key={num}>
                <TableCell>{num}</TableCell>
                <TableCell><Input /></TableCell>
                <TableCell><Input type="file" /></TableCell>
                <TableCell><Input /></TableCell>
                <TableCell>
                  <Input type="file" placeholder="0" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
