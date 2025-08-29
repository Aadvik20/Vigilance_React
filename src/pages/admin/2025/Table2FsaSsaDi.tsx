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
    name: string
    fields: string[] // field names for input names
}

const tableData: RowData[] = [
    {
        id: 1,
        name: "FSA",
        fields: [
            "fsa-pending-cvc",
            "fsa-pending-non-cvc",
            "fsa-due-cvc",
            "fsa-due-non-cvc",
            "fsa-completed-cvc",
            "fsa-completed-non-cvc",
            "fsa-pending-end-cvc",
            "fsa-pending-end-non-cvc",
        ],
    },
    {
        id: 2,
        name: "SSA",
        fields: [
            "ssa-pending-cvc",
            "ssa-pending-non-cvc",
            "ssa-due-cvc",
            "ssa-due-non-cvc",
            "ssa-completed-cvc",
            "ssa-completed-non-cvc",
            "ssa-pending-end-cvc",
            "ssa-pending-end-non-cvc",
        ],
    },
    {
        id: 3,
        name: "DI",
        fields: [
            "di-pending-cvc",
            "di-pending-non-cvc",
            "di-due-cvc",
            "di-due-non-cvc",
            "di-completed-cvc",
            "di-completed-non-cvc",
            "di-pending-end-cvc",
            "di-pending-end-non-cvc",
        ],
    },
]

export function Table2FsaSsaDi() {
    return (
        <div>
            <div className="text-lg font-semibold mb-2">
                Table 2: Disposal of FSA/SSA/DI
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead rowSpan={2} className="w-[8%] text-center text-white">
                            Ser. No.
                        </TableHead>
                        <TableHead rowSpan={2} className="text-white">Particulars</TableHead>
                        <TableHead colSpan={2} className="text-center text-white">
                            Pending as on 18.08.2025 (Nos.)
                        </TableHead>
                        <TableHead colSpan={2} className="text-center text-white">
                            Cases falling due during campaign period (Nos.)
                        </TableHead>
                        <TableHead colSpan={2} className="text-center text-white">
                            Implemented / completed during campaign period (Nos.)
                        </TableHead>
                        <TableHead colSpan={2} className="text-center text-white">
                            Pending as on 17.11.2025 (Nos.)
                        </TableHead>
                    </TableRow>
                    <TableRow>
                        <TableHead className="text-white">CVC</TableHead>
                        <TableHead className="text-white">Non-CVC</TableHead>
                        <TableHead className="text-white">CVC</TableHead>
                        <TableHead className="text-white">Non-CVC</TableHead>
                        <TableHead className="text-white">CVC</TableHead>
                        <TableHead className="text-white">Non-CVC</TableHead>
                        <TableHead className="text-white">CVC</TableHead>
                        <TableHead className="text-white">Non-CVC</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {tableData.map((row) => (
                        <TableRow key={row.id}>
                            <TableCell className="text-center font-bold">{row.id}</TableCell>
                            <TableCell>{row.name}</TableCell>
                            {row.fields.map((field) => (
                                <TableCell key={field}>
                                    <Input type="number" name={field} min={0} placeholder="0" />
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
