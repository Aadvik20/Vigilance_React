import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const movableAssetsQuestions = [
  {
    id: 1,
    question:
      "Whether inventory of assets (plant and machinery, office equipments, vehicles, sundry items etc) and physical assets are reconciled as per extant rules",
    fields: [
      {
        label: "(i) Details of review undertaken during the campaign period and outcome thereof:",
        name: "movable-review-1a",
        placeholder: "Enter details of review and outcome...",
      },
      {
        label: "(ii) Details of action plan proposed for reconciliation which could not be done in the campaign period:",
        name: "movable-review-1b",
        placeholder: "Enter action plan details...",
      },
    ],
  },
  {
    id: 2,
    question:
      "Whether identification of obsolete items/assets has been done and their disposal carried out as per extant rules",
    fields: [
      {
        label: "(i) Details of review undertaken during the campaign period and outcome thereof:",
        name: "movable-review-2a",
        placeholder: "Enter details of review and outcome...",
      },
      {
        label:
          "(ii) Details of assets due for disposal as per extant rules and pending for disposal at the end of campaign period. Action proposed for disposal:",
        name: "movable-review-2b",
        placeholder: "Enter details and proposed action...",
      },
    ],
  },
]


export function Table8Etools() {
  return (
    <div className="space-y-4">
      {/* Table Title */}
      <div className="text-lg font-semibold">Table 8: Review of Movable Assets</div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border shadow">
        <Table>
          <TableHeader className="bg-primary">
            <TableRow>
              <TableHead className="w-[8%] text-center text-white">Ser. No.</TableHead>
              <TableHead className="w-[40%] text-white">Particulars of Review (Movable Assets)</TableHead>
              <TableHead className="w-[40%] text-white">Details</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {movableAssetsQuestions.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="text-center font-bold bg-gray-50">{row.id}</TableCell>
                <TableCell className="align-top">{row.question}</TableCell>
                <TableCell>
                  <div className="flex flex-col gap-4">
                    {row.fields.map((field, idx) => (
                      <div key={idx} className="flex flex-col gap-2">
                        {field.label && <Label htmlFor={field.name}>{field.label}</Label>}
                        <Textarea
                          id={field.name}
                          name={field.name}
                          placeholder={field.placeholder}
                          className="min-h-[80px]"
                        />
                      </div>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
