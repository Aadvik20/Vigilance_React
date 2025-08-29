import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const tableData = [
  {
    id: 1,
    particular: "CTE Paras",
    fields: {
      pending: "cte-pending",
      due: "cte-due",
      submitted: "cte-submitted",
      pendingEnd: "cte-pending-end",
    },
  },
]

export function Table4Training() {
  return (
    <div>
      <div className="text-lg font-semibold mb-2">
        Table 4: Training/Workshop/Sensitization
      </div>
       <div className="overflow-x-auto rounded-lg border shadow">
      <Table>
        {/* Header */}
        <TableHeader className="bg-primary">
          <TableRow>
            <TableHead className="w-[8%] text-white text-center">Ser. No.</TableHead>
            <TableHead className="text-white">Particulars</TableHead>
            <TableHead className="text-white">Pending as on 18.08.2025 (Nos.)</TableHead>
            <TableHead className="text-white">Cases falling due during campaign period (Nos.)</TableHead>
            <TableHead className="text-white">Report submitted to CTEO during campaign period (Nos.)</TableHead>
            <TableHead className="text-white">Pending as on 17.11.2025 (Nos.)</TableHead>
          </TableRow>
        </TableHeader>

        {/* Body */}
        <TableBody>
          {tableData.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="text-center font-bold">{row.id}</TableCell>
              <TableCell>{row.particular}</TableCell>
              <TableCell><Input type="number" name={row.fields.pending} min={0} placeholder="0" /></TableCell>
              <TableCell><Input type="number" name={row.fields.due} min={0} placeholder="0" /></TableCell>
              <TableCell><Input type="number" name={row.fields.submitted} min={0} placeholder="0" /></TableCell>
              <TableCell><Input type="number" name={row.fields.pendingEnd} min={0} placeholder="0" /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
    </div>
  )
}
