import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"


const tableData = [
  {
    id: 1,
    particular: "Systemic Improvements",
    fields: {
      pendingCVC: "si-pending-cvc",
      pendingCVO: "si-pending-cvo",
      completedCVC: "si-completed-cvc",
      completedCVO: "si-completed-cvo",
      summary: "si-summary",
      pendingEndCVC: "si-pending-end-cvc",
      pendingEndCVO: "si-pending-end-cvo",
    },
  },
]

export function Table3Systemic() {
  return (
    <div>
      <div className="text-lg font-semibold mb-2">
        Table 3: Systemic Improvement Measures
      </div>
      <div className="overflow-x-auto rounded-lg border shadow">
      <Table>
        {/* Table Header */}
        <TableHeader className="bg-primary">
          <TableRow>
            <TableHead rowSpan={2} className="w-[8%] text-center text-white">
              Ser. No.
            </TableHead>
            <TableHead rowSpan={2} className="text-white">
              Particulars
            </TableHead>
            <TableHead colSpan={2} className="text-center text-white">
              Pending as on 18.08.2025 (Nos.)
            </TableHead>
            <TableHead colSpan={2} className="text-center text-white">
              Implemented / completed during campaign period (Nos.)
            </TableHead>
            <TableHead rowSpan={2} className="text-white">
              Brief Summary of each
            </TableHead>
            <TableHead colSpan={2} className="text-center text-white">
              Pending as on 17.11.2025 (Nos.)
            </TableHead>
          </TableRow>
          <TableRow>
            <TableHead className="text-white">CVC</TableHead>
            <TableHead className="text-white">CVO</TableHead>
            <TableHead className="text-white">CVC</TableHead>
            <TableHead className="text-white">CVO</TableHead>
            <TableHead className="text-white">CVC</TableHead>
            <TableHead className="text-white">CVO</TableHead>
          </TableRow>
        </TableHeader>

        {/* Table Body */}
        <TableBody>
          {tableData.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="text-center font-bold">{row.id}</TableCell>
              <TableCell>{row.particular}</TableCell>
              <TableCell><Input type="number" name={row.fields.pendingCVC} min={0} placeholder="0" /></TableCell>
              <TableCell><Input type="number" name={row.fields.pendingCVO} min={0} placeholder="0" /></TableCell>
              <TableCell><Input type="number" name={row.fields.completedCVC} min={0} placeholder="0" /></TableCell>
              <TableCell><Input type="number" name={row.fields.completedCVO} min={0} placeholder="0" /></TableCell>
              <TableCell><Textarea name={row.fields.summary} className="min-h-[40px]" /></TableCell>
              <TableCell><Input type="number" name={row.fields.pendingEndCVC} min={0} placeholder="0" /></TableCell>
              <TableCell><Input type="number" name={row.fields.pendingEndCVO} min={0} placeholder="0" /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
    </div>
  )
}
