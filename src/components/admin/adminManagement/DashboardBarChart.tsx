import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Filter, X, ChevronDown } from 'lucide-react';
import { useAppSelector } from '@/app/hooks';
import { RootState } from '@/app/store';
import { Checkbox } from '@/components/ui/checkbox';
import ShowReportingEmployeeDailog from './ShowReportingEmployeeDailog';
const GRADE_KEYS = ['E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'ED', 'DR', 'MD'];
const GRADE_COLORS: Record<string, string> = {
  E0: '#3b82f6',
  E1: '#10b981',
  E2: '#f59e0b',
  E3: '#ef4444',
  E4: '#8b5cf6',
  E5: '#06b6d4',
  E6: '#f97316',
  E7: '#e11d48',
  E8: '#22c55e',
  E9: '#0ea5e9',
  ED: '#a855f7',
  DR: '#64748b',
  MD: '#84cc16',
};

// Helper function to normalize string formatting
const normalizeString = (str: string): string => {
  return str
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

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

interface GradeData {
  Location: string;
  Status: string;
  [key: string]: string | number;
}

interface SelectedData {
  location: string;
  grade: string;
  count: number;
  status: string;
  employees?: Employee[];
}

const DashboardBarChart = ({ propData = null }) => {
  // Use prop data if provided, otherwise use Redux data
  const reduxData = useAppSelector((state: RootState) => state.dashboard);
  const employees: Employee[] = propData ? [] : reduxData?.employeeDetilsWithStatus || [];
  const data: GradeData[] = propData || reduxData.gradeWiseCounts || [];

  // State management
  const [statusFilter, setStatusFilter] = useState<'All' | 'Approved' | 'Initiated' | 'Rejected'>('Approved');
  const [selected, setSelected] = useState<SelectedData | null>(null);
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const allLocations = useMemo(() => {
    const locationSet = new Set<string>();
    data.forEach((row) => {
      if (row.Location) {
        locationSet.add(normalizeString(row.Location));
      }
    });
    return Array.from(locationSet).sort();
  }, [data]);

  // 🔹 State for filters
  const [selectedGrades, setSelectedGrades] = useState<string[]>(GRADE_KEYS);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  // Initialize selected locations when allLocations changes
  useEffect(() => {
    setSelectedLocations(allLocations);
  }, [allLocations]);

  // 🔹 Toggle functions with better logic
  const toggleSelection = useCallback((list: string[], setList: (v: string[]) => void, value: string) => {
    setList((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]));
  }, []);

  const toggleSelectAll = useCallback((list: string[], all: string[], setList: (v: string[]) => void) => {
    setList(list.length === all.length ? [] : [...all]);
  }, []);

  // 🔹 Get filtered employees for selected bar (Only Approved employees)
  const getFilteredEmployees = useCallback(
    (location: string, grade: string) => {
      return employees.filter(
        (employee) => employee?.PositionGrade === grade && normalizeString(employee?.Location || '') === location && employee?.Status === 'Approved' // Only show approved employees
      );
    },
    [employees]
  );

  // 🔹 Transform data with improved logic
  const chartData = useMemo(() => {
    if (!data.length) return [];
    const grouped: Record<string, any> = {};
    data.forEach((row) => {
      if (statusFilter !== 'All' && row.Status !== statusFilter) return;
      const location = normalizeString(row.Location || '');
      if (!selectedLocations.includes(location)) return;
      if (!grouped[location]) {
        grouped[location] = { Location: location };
        GRADE_KEYS.forEach((grade) => {
          grouped[location][grade] = 0;
        });
      }
      GRADE_KEYS.forEach((grade) => {
        const count = Number(row[grade]) || 0;
        grouped[location][grade] += count;
      });
    });
    return Object.values(grouped).filter((item: any) => {
      return selectedGrades.some((grade) => item[grade] > 0);
    });
  }, [data, statusFilter, selectedLocations, selectedGrades]);

  // 🔹 Handle bar click with improved data
  const handleBarClick = useCallback(
    (chartData: any, grade: string) => {
      const location = chartData.Location;
      const count = chartData[grade];
      const filteredEmployees = getFilteredEmployees(location, grade);

      setSelected({
        location,
        grade,
        count,
        status: statusFilter,
        employees: filteredEmployees,
      });
    },
    [getFilteredEmployees, statusFilter]
  );
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, entry: any) => sum + entry.value, 0);
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-semibold">{`Location: ${label}`}</p>
          <p className="text-sm text-gray-600">{`Total: ${total}`}</p>
          {payload.map((entry: any) => (
            <p key={entry.dataKey} style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };
  if (!data || data?.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center text-gray-500">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No data available</p>
            <p className="text-sm">Please check your data source or try refreshing the page.</p>
          </div>
        </CardContent>
      </Card>
    );
  }
  const FilterSection = ({ title, children, color = 'slate' }) => (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 bg-${color}-500 rounded-full`}></div>
        <span className="text-sm font-medium text-slate-700">{title}</span>
      </div>
      {children}
    </div>
  );

  return (
    <div className="w-full">
      <div>
        <div className="flex items-center justify-between">
          <button
            onClick={() => setIsFiltersVisible(!isFiltersVisible)}
            className="flex items-center gap-2 px-3 py-2 text-sm border rounded-md hover:bg-gray-50"
          >
            <Filter className="h-4 w-4" />
            {isFiltersVisible ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="space-y-6">
          {isFiltersVisible && (
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-slate-500" />
                  <span className="font-medium text-slate-800">Filters</span>
                  {/* Active filter count */}
                  <div className="flex gap-1">
                    {statusFilter !== 'All' && <span className="px-1.5 py-0.5 text-xs bg-emerald-100 text-emerald-700 rounded">Status</span>}
                    {selectedGrades.length !== GRADE_KEYS.length && (
                      <span className="px-1.5 py-0.5 text-xs bg-blue-100 text-blue-700 rounded">{selectedGrades.length} Grades</span>
                    )}
                    {selectedLocations.length !== allLocations.length && (
                      <span className="px-1.5 py-0.5 text-xs bg-amber-100 text-amber-700 rounded">{selectedLocations.length} Locations</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setIsFiltersVisible(false)}
                  className="w-6 h-6 flex items-center justify-center rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Filter Content */}
              <div className="p-4 space-y-4">
                <FilterSection title="Status" color="emerald">
                  <div className="relative">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Approved">✅ Approved</option>
                      <option value="Initiated">⏳ Initiated</option>
                      <option value="Rejected">❌ Rejected</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </FilterSection>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Grade Filter - Horizontal Pills */}
                  <FilterSection title="Position Grades" color="blue">
                    <div className="space-y-2">
                      <button
                        onClick={() => toggleSelectAll(selectedGrades, GRADE_KEYS, setSelectedGrades)}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {selectedGrades.length === GRADE_KEYS.length ? 'Deselect All' : 'Select All'}
                      </button>
                      <div className="flex flex-wrap gap-1.5">
                        {GRADE_KEYS.map((grade) => (
                          <button
                            key={grade}
                            onClick={() => toggleSelection(selectedGrades, setSelectedGrades, grade)}
                            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                              selectedGrades.includes(grade) ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {grade}
                          </button>
                        ))}
                      </div>
                    </div>
                  </FilterSection>

                  {/* Location Filter - Checkboxes */}
                  <FilterSection title="Locations" color="amber">
                    <div className="space-y-2">
                      <button
                        onClick={() => toggleSelectAll(selectedLocations, allLocations, setSelectedLocations)}
                        className="text-xs text-amber-600 hover:text-amber-800 font-medium"
                      >
                        {selectedLocations.length === allLocations.length ? 'Deselect All' : 'Select All'}
                      </button>
                      <div className="space-y-1.5 max-h-24 overflow-y-auto">
                        {allLocations.map((location) => (
                          <label key={location} className="flex items-center gap-2 cursor-pointer group">
                            <Checkbox
                              checked={selectedLocations.includes(location)}
                              onCheckedChange={() => toggleSelection(selectedLocations, setSelectedLocations, location)}
                            />
                            <span className="text-sm text-slate-600 group-hover:text-slate-800">{location}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </FilterSection>
                </div>

                {/* Quick Reset */}
                <div className="pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setStatusFilter('All');
                      setSelectedGrades([...GRADE_KEYS]);
                      setSelectedLocations([...allLocations]);
                    }}
                    className="text-xs text-slate-500 hover:text-slate-700 underline"
                  >
                    Reset all filters
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-sm text-blue-600">Total Locations</div>
              <div className="text-xl font-bold text-blue-800">{chartData.length}</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="text-sm text-green-600">Active Grades</div>
              <div className="text-xl font-bold text-green-800">{selectedGrades.length}</div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <div className="text-sm text-purple-600">Status Filter</div>
              <div className="text-xl font-bold text-purple-800">{statusFilter}</div>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <div className="text-sm text-orange-600">Total Employees</div>
              <div className="text-xl font-bold text-orange-800">
                {chartData.reduce((sum: number, item: any) => sum + selectedGrades.reduce((gradeSum, grade) => gradeSum + (item[grade] || 0), 0), 0)}
              </div>
            </div>
          </div>

          {chartData.length > 0 ? (
            <div className="w-full">
              <ResponsiveContainer width="100%" height={500}>
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="Location" angle={-25} textAnchor="end" interval={0} height={100} fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />

                  {selectedGrades.map((grade) => (
                    <Bar
                      key={grade}
                      dataKey={grade}
                      stackId="grades"
                      fill={GRADE_COLORS[grade]}
                      cursor="pointer"
                      onClick={(data) => handleBarClick(data, grade)}
                      stroke="#fff"
                      strokeWidth={1}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-12">
              <Users className="h-16 w-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg">No data matches current filters</p>
              <p className="text-sm">Try adjusting your filter selections</p>
            </div>
          )}
        </div>
      </div>

      <ShowReportingEmployeeDailog employeeList={employees} selected={selected} setSelected={setSelected} />
    </div>
  );
};

export default DashboardBarChart;
