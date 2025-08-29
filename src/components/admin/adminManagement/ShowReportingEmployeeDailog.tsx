import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Users } from 'lucide-react';
import React, { useCallback, useState } from 'react';
interface Employee {
  Index?: number;
  Status?: string;
  status1?: number;
  EmployeeCode?: string;
  UserName?: string;
  PositionGrade?: string;
  Post?: string;
  Department?: string;
  Location?: string;
  ReportingOfficeCode?: string;
  ReportingOfficeName?: string;
  Session?: string;
  TotalCount?: number;
  [key: string]: any;
}
const ShowReportingEmployeeDailog = ({ setSelected, selected, employeeList }) => {
  const [expandedReportees, setExpandedReportees] = useState<Set<string>>(new Set());

  const groupEmployeesByReportingOfficer = useCallback((employeeList: Employee[]) => {
    const grouped = employeeList.reduce((acc, employee) => {
      const reportingOfficer = employee.ReportingOfficeName || 'No Reporting Officer';
      if (!acc[reportingOfficer]) {
        acc[reportingOfficer] = [];
      }
      acc[reportingOfficer].push(employee);
      return acc;
    }, {} as Record<string, Employee[]>);

    return Object.entries(grouped)
      .map(([reportingOfficer, employees]) => ({
        reportingOfficer,
        employees,
        count: employees.length,
      }))
      .sort((a, b) => b.count - a.count); // Sort by count descending
  }, []);
  // 🔹 Toggle expanded state for reporting officers
  const toggleReportingOfficer = useCallback((reportingOfficer: string) => {
    setExpandedReportees((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reportingOfficer)) {
        newSet.delete(reportingOfficer);
      } else {
        newSet.add(reportingOfficer);
      }
      return newSet;
    });
  }, []);
  return (
    <Dialog
      open={!!selected}
      onOpenChange={(open) => {
        if (!open) {
          setSelected(null);
          setExpandedReportees(new Set()); // Reset expanded state when modal closes
        }
      }}
    >
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        {selected && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center mb-2">
              <div className="flex items-center gap-1 px-3 pl-0">
                <span className="text-gray-500 text-xs">Location</span>
                <span className="text-blue-600 font-semibold">{selected.location}</span>
              </div>
              <div className="flex items-center gap-1 px-3">
                <span className="text-gray-500 text-xs">Grade</span>
                <span className="text-purple-600 font-semibold">{selected.grade}</span>
              </div>
              <div className="flex items-center gap-1 px-3">
                <span className="text-gray-500 text-xs">Approved</span>
                <span className="text-green-600 font-semibold">{selected.employees?.length || 0}</span>
              </div>
              <div className="flex items-center gap-1 px-3">
                <span className="text-gray-500 text-xs">Officers</span>
                <span className="text-orange-600 font-semibold">{selected.employees ? groupEmployeesByReportingOfficer(selected.employees).length : 0}</span>
              </div>
            </div>
            {selected.employees && selected.employees.length > 0 ? (
              <div className="flex-1 min-h-0">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-800">Reporting Officers</h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setExpandedReportees(new Set(groupEmployeesByReportingOfficer(selected.employees!).map((g) => g.reportingOfficer)))}
                      className="px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
                    >
                      Expand All
                    </button>
                    <button
                      onClick={() => setExpandedReportees(new Set())}
                      className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors"
                    >
                      Collapse All
                    </button>
                  </div>
                </div>

                <div className=" max-h-[70vh] overflow-y-auto border rounded-lg bg-white">
                  {groupEmployeesByReportingOfficer(selected.employees).map((group, groupIndex) => (
                    <div key={group.reportingOfficer} className="border-b border-gray-100 last:border-b-0">
                      <button
                        onClick={() => toggleReportingOfficer(group.reportingOfficer)}
                        className="w-full flex items-center justify-between p-4 py-2 hover:bg-gray-50 transition-colors text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
                            {expandedReportees.has(group.reportingOfficer) ? (
                              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                              </svg>
                            ) : (
                              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                              </svg>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-gray-900">{group.reportingOfficer}</div>
                            <div className="text-xs text-gray-500">
                              {group.employees[0]?.Department} • Code: {group.employees[0]?.ReportingOfficeCode}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {group.count} {group.count === 1 ? 'Employee' : 'Employees'}
                          </span>
                        </div>
                      </button>

                      {/* Employees Under This Reporting Officer */}
                      {expandedReportees?.has(group?.reportingOfficer) && (
                        <div className="bg-gray-50">
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-gray-100">
                                <tr>
                                  <th className="text-left p-3 px-2 font-medium text-gray-700">Sr. No.</th>
                                  <th className="text-left p-3 font-medium text-gray-700">Employee Code</th>
                                  <th className="text-left p-3 font-medium text-gray-700">Name</th>
                                  <th className="text-left p-3 font-medium text-gray-700">Post</th>
                                  <th className="text-left p-3 font-medium text-gray-700">Department</th>
                                  <th className="text-left p-3 font-medium text-gray-700">Session</th>
                                  <th className="text-left p-3 font-medium text-gray-700">Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {group.employees.map((employee, empIndex) => (
                                  <tr key={employee.EmployeeCode || empIndex} className="border-t border-gray-200 hover:bg-white transition-colors">
                                    <td className="p-3 py-2 text-gray-600">{empIndex + 1}</td>
                                    <td className="p-3 py-2">
                                      <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{employee.EmployeeCode}</span>
                                    </td>
                                    <td className="p-3 py-2 text-xs text-gray-900">{employee.UserName}</td>
                                    <td className="p-3 py-2 text-xs text-gray-700">{employee.Post ?? '-'}</td>
                                    <td className="p-3 py-2 text-xs text-gray-700">{employee.Department}</td>
                                    <td className="p-3 py-2 text-xs text-gray-700">{employee.Session}</td>
                                    <td className="p-3 py-2 text-xs">
                                      <span
                                        className={`inline-flex text-xs items-center px-2 py-1 rounded-full text-xs ${
                                          employee.Status === 'Approved'
                                            ? 'bg-green-100 text-green-800'
                                            : employee.Status === 'Rejected'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                        }`}
                                      >
                                        {employee.Status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500 py-12">
                <div className="text-center">
                  <Users className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg font-medium">No Approved Employees</p>
                  <p className="text-sm">No approved employees found for this grade and location.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ShowReportingEmployeeDailog;
