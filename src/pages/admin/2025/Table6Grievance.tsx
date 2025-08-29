import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"

const igotCourses = [
    { id: 1, courseName: "igot-course-1", completed: "igot-completed-1" },
    { id: 2, courseName: "igot-course-2", completed: "igot-completed-2" },
    { id: 3, courseName: "igot-course-3", completed: "igot-completed-3" },
]

export function Table6Grievance() {
    return (
        <div className="space-y-4">
            {/* Table Title */}
            <div className="text-lg font-semibold">Table 6: iGOT Courses</div>

            {/* Table */}
            <div className="overflow-x-auto rounded-lg border shadow">
                <Table>
                    <TableHeader className="bg-primary">
                        <TableRow>
                            <TableHead className="w-[8%] text-white text-center">Ser. No.</TableHead>
                            <TableHead className="w-[40%] text-white">Name of the Course on iGOT</TableHead>
                            <TableHead className="w-[40%] text-white">
                                No. of Employees who have completed the course during the campaign period
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {igotCourses.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell className="text-center font-bold">{row.id}</TableCell>
                                <TableCell>
                                    <Input type="text" name={row.courseName} placeholder="Course Name" />
                                </TableCell>
                                <TableCell>
                                    <Input type="number" name={row.completed} min={0} placeholder="0" />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
