import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function Table9Digital() {
  return (
    <div className="space-y-4">
      {/* Table Title */}
      <div className="text-lg font-semibold">Table 9: Digital Services &amp; Website Updates</div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border shadow">
        <Table>
          <TableHeader className="bg-primary">
            <TableRow>
              <TableHead className="w-[8%] text-center text-white">Ser. No.</TableHead>
              <TableHead className="w-[40%] text-white">Particulars</TableHead>
              <TableHead className="w-[40%] text-white">Information</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {/* Row 1 */}
            <TableRow>
              <TableCell className="text-center font-bold bg-gray-50">1</TableCell>
              <TableCell className="align-top">
                Provision for regular updation and maintenance of websites and submission of periodic compliance certificate with respect to website updation to the specified authority / NIC
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="digital-review-1">Details of action taken during the campaign period:</Label>
                  <Textarea
                    id="digital-review-1"
                    name="digital-review-1"
                    placeholder="Enter details of website maintenance and compliance actions..."
                    className="min-h-[100px]"
                  />
                </div>
              </TableCell>
            </TableRow>

            {/* Row 2 */}
            <TableRow>
              <TableCell className="text-center font-bold bg-gray-50">2</TableCell>
              <TableCell className="align-top">
                Identification of new areas of digital services to customers/stakeholders was carried out and implemented
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-3">
                  <Label>Details may be provided:</Label>

                  <Input
                    type="text"
                    name="digital-service-1"
                    placeholder="1. New digital service area..."
                  />
                  <Input
                    type="text"
                    name="digital-service-2"
                    placeholder="2. New digital service area..."
                  />
                  <Input
                    type="text"
                    name="digital-service-3"
                    placeholder="3. New digital service area..."
                  />

                  <div className="flex flex-col gap-2 mt-2">
                    <Label htmlFor="digital-additional">Additional Details:</Label>
                    <Textarea
                      id="digital-additional"
                      name="digital-additional"
                      placeholder="Provide additional details about implementation and impact..."
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
