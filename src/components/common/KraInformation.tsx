import React, { useMemo, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import Select from 'react-select';
import { Button } from '../ui/button';
import { Save, Send, Trash2, Edit3 } from 'lucide-react';
import { getFutureDate } from '@/lib/helperFunction';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';

const KraInformation = ({
  rows,
  formMode = 'view',
  setRows,
  handleSaveDraft,
  isLoading = false,
  handleSubmit,
  showSubmitBtn = false,
  showDraftBtn = false,
}) => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    rowIndex: null,
    tempText: '',
  });

  const addRow = () => {
    setRows([...rows, { tId: Date.now(), id: 0, kra: '', mou: 'yes', weightage: '0', date: getFutureDate(2), remarks: '' }]);
  };

  const totalWeightage = useMemo(() => {
    return rows?.reduce((sum, row) => {
      const weight = parseFloat(row.weightage) || 0;
      return sum + weight;
    }, 0);
  }, [rows]);

  const progressPercentage = Math.min((totalWeightage / 100) * 100, 100);

  const removeRow = (id) => {
    setRows(rows.filter((row) => row.tId !== id));
  };

  const updateRow = (index, field, value) => {
    let newValue = value;
    if (field == 'weightage') {
      const num = Number(value);
      if (num > 100) {
        newValue = '100';
      }
    }
    if (field === 'date') {
      const today = new Date();
      const selectedDate = new Date(value);

      // ✅ Block past/today dates
      if (selectedDate <= today) {
        return; // do not update row
      }
    }

    const newRows = [...rows];
    newRows[index] = { ...newRows[index], [field]: newValue };
    setRows(newRows);
  };

  const handleMouChange = (index, selectedOption) => {
    updateRow(index, 'mou', selectedOption?.value || '');
  };

  const openKraModal = (index) => {
    if (formMode === 'view') return;

    setModalState({
      isOpen: true,
      rowIndex: index,
      tempText: rows[index].kra || '',
    });
  };

  const closeKraModal = () => {
    setModalState({
      isOpen: false,
      rowIndex: null,
      tempText: '',
    });
  };

  const saveKraText = () => {
    if (modalState.rowIndex !== null) {
      updateRow(modalState.rowIndex, 'kra', modalState.tempText);
    }
    closeKraModal();
  };

  const getProgressColor = () => {
    if (totalWeightage < 50) return 'bg-red-500';
    if (totalWeightage < 80) return 'bg-yellow-500';
    if (totalWeightage === 100) return 'bg-green-500';
    if (totalWeightage > 100) return 'bg-red-600';
    return 'bg-blue-500';
  };

  return (
    <div className="">
      <div className=" bg-white mb-3">
        {/* <div className="w-full bg-gray-200 rounded-full h-1">
          <div
            className={`h-1 rounded-full transition-all duration-300 ${getProgressColor()}`}
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          ></div>
        </div> */}

        {/* <div className="flex justify-between text-[16px] text-gray-600 mt-3">
          <span className={totalWeightage === 100 ? 'text-green-600 font-semibold' : totalWeightage > 100 ? 'text-red-600 font-semibold' : ''}>
            {totalWeightage === 100 ? '✓ Perfect!' : totalWeightage > 100 ? '⚠ Exceeds 100%' : `${100 - totalWeightage}% left`}
          </span>
        </div> */}
      </div>

      <div className="relative w-full max-h-[45vh] overflow-auto border border-gray-200 rounded-lg">
        <Table>
          <TableHeader className="bg-blue-600 text-white">
            <TableRow>
              <TableHead className="text-center min-w-[80px] text-white">Sr. No.</TableHead>
              <TableHead className="text-white">Key Result Area *</TableHead>
              <TableHead className="text-white min-w-[170px]">MoU Item (Yes/No)</TableHead>
              <TableHead className="text-white min-w-[120px]">Weightage *</TableHead>
              <TableHead className="text-white">Target Date *</TableHead>
              <TableHead className="text-white">Remarks</TableHead>
              <TableHead className="text-white">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows?.map((row, index) => (
              <TableRow key={row.tId} className="hover:bg-gray-50">
                <TableCell className="text-center font-medium">{index + 1}</TableCell>
                <TableCell>
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Click to enter Key Result Area"
                      value={row.kra}
                      onClick={() => openKraModal(index)}
                      onChange={() => {}} // Prevent direct editing
                      disabled={formMode === 'view'}
                      readOnly={true}
                      className="min-w-[200px] cursor-pointer pr-8"
                    />
                    {formMode !== 'view' && (
                      <Edit3 onClick={() => openKraModal(index)} className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  <RadioGroup
                    value={row.mou || ''}
                    onValueChange={(value) => handleMouChange(index, { label: value === 'yes' ? 'Yes' : 'No', value })}
                    className="flex gap-4"
                    disabled={formMode === 'view'}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id={`yes-${index}`} />
                      <Label htmlFor={`yes-${index}`}>Yes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id={`no-${index}`} />
                      <Label htmlFor={`no-${index}`}>No</Label>
                    </div>
                  </RadioGroup>
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    placeholder="0"
                    value={row.weightage}
                    onChange={(e) => updateRow(index, 'weightage', e.target.value)}
                    disabled={formMode === 'view'}
                    min="0"
                    max="100"
                    className="w-20"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                    type="date"
                    value={row.date}
                    onChange={(e) => updateRow(index, 'date', e.target.value)}
                    disabled={formMode === 'view'}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="text"
                    placeholder="Enter remarks"
                    value={row.remarks}
                    onChange={(e) => updateRow(index, 'remarks', e.target.value)}
                    disabled={formMode === 'view'}
                    className="min-w-[150px]"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeRow(row.tId)}
                    disabled={rows.length === 1 || formMode === 'view'}
                    className={`bg-red-100 text-red-600 hover:bg-red-200 p-2 ${rows.length === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title="Delete row"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* KRA Modal */}
      <Dialog open={modalState.isOpen} onOpenChange={closeKraModal}>
        <DialogContent onPointerDownOutside={(e) => e.preventDefault()} onEscapeKeyDown={(e) => e.preventDefault()} className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Enter Key Result Area</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              placeholder="Enter your key result area details here. You can write multiple lines and detailed descriptions..."
              value={modalState.tempText}
              onChange={(e) => setModalState((prev) => ({ ...prev, tempText: e.target.value }))}
              className="min-h-[200px] resize-y"
              autoFocus
            />
          </div>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={closeKraModal}>
              Cancel
            </Button>
            <Button onClick={saveKraText} className="bg-blue-600 hover:bg-blue-700">
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex justify-between items-center mt-2">
        {formMode !== 'view' && (
          <Button onClick={addRow} variant="outline" className="bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100">
            + Add Row
          </Button>
        )}

        <div className="flex gap-3 ml-auto">
          {formMode !== 'view' && (
            <>
              {showDraftBtn && (
                <Button
                  onClick={handleSaveDraft}
                  disabled={
                    isLoading ||
                    rows.filter((row) => !row.kra.trim() || !row.weightage.trim() || !row.date.trim() || !row.remarks.trim() || !row.mou.trim()).length
                  }
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {isLoading ? 'Saving...' : 'Save as Draft'}
                </Button>
              )}
              {showSubmitBtn && (
                <Button
                  onClick={handleSubmit}
                  disabled={isLoading || totalWeightage !== 100}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {isLoading ? 'Submitting...' : 'Submit KRA'}
                </Button>
              )}
            </>
          )}
        </div>
      </div>
      {totalWeightage !== 100 && formMode !== 'view' && (
        <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> You can save as draft with any weightage, but final submission requires exactly 100% total weightage.
          </p>
        </div>
      )}
    </div>
  );
};

export default KraInformation;
