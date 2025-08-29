import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"


const reviewQuestions = [
  {
    id: 1,
    question:
      "Whether documents in respect of the properties owned by the organizations have been properly documented, verified and digitized as per extant rules",
    fields: [
      {
        label: "(i) Details of review undertaken during the campaign period and outcome thereof:",
        name: "assets-review-1a",
        placeholder: "Enter details of review and outcome...",
      },
      {
        label:
          "(ii) Details of land/properties for which requisite ownership document/lease agreement are not available, and action plan proposed to rectify the situation:",
        name: "assets-review-1b",
        placeholder: "Enter details and action plan...",
      },
    ],
  },
  {
    id: 2,
    question: "In case of property under lease, whether lease agreements are available and periodically reviewed",
    fields: [
      {
        label: "",
        name: "assets-review-2",
        placeholder: "Provide details about lease agreements and review process...",
      },
    ],
  },
  {
    id: 3,
    question: "Whether encroachments have been identified and future plan of action drawn for such properties",
    fields: [
      {
        label: "(i) Details of review undertaken during the campaign period and outcome thereof:",
        name: "assets-review-3a",
        placeholder: "Enter details of review and outcome...",
      },
      {
        label:
          "(ii) Details of land/properties which have been encroached upon and action plan proposed to rectify the situation:",
        name: "assets-review-3b",
        placeholder: "Enter details and action plan...",
      },
    ],
  },
]

export function Table7IntegrityPledge() {
  return (
    <div className="space-y-4">
      {/* Table Title */}
      <div className="text-lg font-semibold">Table 7: Review of Fixed Assets</div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border shadow">
        <Table>
          <TableHeader className="bg-primary">
            <TableRow>
              <TableHead className="w-[8%] text-center text-white">Ser. No.</TableHead>
              <TableHead className="w-[40%] text-white">Particulars of Review (Fixed assets)</TableHead>
              <TableHead className="w-[40%] text-white">Details</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {reviewQuestions.map((row) => (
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
