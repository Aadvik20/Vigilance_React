import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"

const trainingData = [
  {
    id: 1,
    subject: "Investigation & Report",
    fields: {
      masterTrainers: "inv-master-trainers",
      employeesTrained: "inv-employees-trained",
      totalTrained: "inv-total-trained",
    },
  },
  {
    id: 2,
    subject: "Framing of Chargesheet",
    fields: {
      masterTrainers: "charge-master-trainers",
      employeesTrained: "charge-employees-trained",
      totalTrained: "charge-total-trained",
    },
  },
  {
    id: 3,
    subject: "Conducting CTE Type Intensive Examinations",
    fields: {
      masterTrainers: "cte-master-trainers",
      employeesTrained: "cte-employees-trained",
      totalTrained: "cte-total-trained",
    },
  },
]

export function Table5Outreach() {
  return (
    <div>

       <div className="space-y-4">
      {/* Table Title */}
      <div className="text-lg font-semibold">Table 5: Capacity Building Programs</div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border shadow">
        <Table>
          <TableHeader className="bg-primary">
            <TableRow>
              <TableHead className="w-[8%] text-white text-center">Ser. No.</TableHead>
              <TableHead className="text-white">Subject matter of Training</TableHead>
              <TableHead className="text-white">No of Master Trainers trained*</TableHead>
              <TableHead className="text-white">No of Employees trained (incl. by Master Trainers)</TableHead>
              <TableHead className="text-white">Total no. of Employees Trained</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {trainingData.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="text-center font-bold">{row.id}</TableCell>
                <TableCell>{row.subject}</TableCell>
                <TableCell>
                  <Input type="number" name={row.fields.masterTrainers} min={0} placeholder="0" />
                </TableCell>
                <TableCell>
                  <Input type="number" name={row.fields.employeesTrained} min={0} placeholder="0" />
                </TableCell>
                <TableCell>
                  <Input type="number" name={row.fields.totalTrained} min={0} placeholder="0" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Detail Section */}
      <div className="text-sm text-gray-600">
        *List of master trainers (name, address, contact number, email ID, subject matter) to be uploaded by the
        organizations at{" "}
        <a
          href="https://qpr.cvc.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          https://qpr.cvc.gov.in/
        </a>
      </div>
    </div>
    </div>
  )
}
