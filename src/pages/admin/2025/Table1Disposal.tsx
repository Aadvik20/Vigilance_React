import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"

type RowData = {
  id: number
  particular: string
}

const tableData: RowData[] = [
  {
    id: 1,
    particular:
      "Complaints received on or before 30.06.2025 pending as on 18.08.2025",
  },
  {
    id: 2,
    particular:
      "Complaints received on or before 30.06.2025 disposed during the campaign period",
  },
  {
    id: 3,
    particular:
      "Complaints received on or before 30.06.2025 and pending as on 17.11.2025",
  },
]

export function Table1Disposal() {
  return (
    <div>
      <div className="text-lg font-semibold mb-2">
        Table 1: Disposal of Pending Complaints
      </div>
      <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[8%] text-white">Ser. No.</TableHead>
          <TableHead className="text-white">Particulars</TableHead>
          <TableHead className="text-white">Number</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tableData.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.particular}</TableCell>
            <TableCell>
              <Input type="number" placeholder="0" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </div>
  )
}
