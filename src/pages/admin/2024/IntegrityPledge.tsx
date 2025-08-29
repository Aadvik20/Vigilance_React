import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function IntegrityPledge() {
  return (
    <div className="table-section">
      <div className="text-lg font-semibold mb-2">
        Table 1 - Integrity Pledge
      </div>
      <div className="overflow-x-auto rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-white w-[7%]">Ser. No.</TableHead>
              <TableHead className="text-white">Total no. of employees who have undertaken e-pledge	</TableHead>
              <TableHead className="text-white">Total no. of customers who have undertaken e-pledge</TableHead>
              <TableHead className="text-white">TTotal no. or’ citizen who have undertaken e-pledge</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2].map((num) => (
              <TableRow key={num}>
                <TableCell>{num}</TableCell>
                <TableCell><Input placeholder="0" /></TableCell>
                <TableCell><Input placeholder="0" /></TableCell>
                <TableCell><Input placeholder="0" /></TableCell>
              </TableRow>
            ))}
         </TableBody>
        </Table>
      </div>

    </div>
  );
}
