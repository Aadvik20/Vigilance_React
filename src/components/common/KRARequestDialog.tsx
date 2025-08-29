import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { FileText } from 'lucide-react';
import KraInformation from './KraInformation';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { useGetDraftsByUser } from '@/hooks/useGetDraftsByUser';
import Loader from '../ui/loader';
import { useAppSelector } from '@/app/hooks';
import { RootState } from '@/app/store';

const KRARequestDialog = ({
  isOpen,
  setIsOpen,
  selectedRequest,
  activeTab,
  setSelectedRequest,
  handleApproveOrRejectKra = (data, status, remarks) => {},
  handleSaveDraftKra = (data) => {},
}) => {
  const [rows, setRows] = useState<any[]>([]);
  const userInfo = useAppSelector((state: RootState) => state.user);
  const { data, loading } = useGetDraftsByUser(userInfo?.EmpCode, selectedRequest?.pkKraUser);
  const [isEditMode, setIsEditMode] = useState(false);

  // State for confirmation modal
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    if (selectedRequest) {
      const mappedRows =
        data?.data?.result?.length > 0
          ? data?.data?.result.map((item: any) => ({
              id: item.id || 0,
              tId: item.id || 0,
              kra: item.keyResultArea || '',
              mou: item.priority || '',
              weightage: item.weightage?.toString() || '',
              date: item.targetDate ? item.targetDate.split('T')[0] : '',
              remarks: item.remarks || '',
            }))
          : selectedRequest.kraFormDetails?.map((item: any) => ({
              id: item.pkkraForm || 0,
              tId: item.pkkraForm || 0,
              kra: item.keyResultArea || '',
              mou: item.priority || '',
              weightage: item.weightage?.toString() || '',
              date: item.targetDate ? item.targetDate.split('T')[0] : '',
              remarks: item.remarks || '',
            }));

      setRows(mappedRows);
    }
  }, [selectedRequest, data]);

  if (!selectedRequest) return null;

  const handleConfirm = () => {
    if (!actionType) return;
    handleApproveOrRejectKra(rows, actionType === 'approve', remarks);
    setRemarks('');
    setActionType(null);
    setConfirmOpen(false);
  };
console.log(rows,"rowa")
  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={() => {
          setIsOpen(false);
          setSelectedRequest(null);
        }}
      >
        <DialogContent
          onPointerDownOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
          className="max-w-5xl max-h-[90vh] overflow-y-auto"
        >
          {loading && <Loader />}
          <DialogHeader className="border-b border-gray-200 pb-3">
            <div className="flex items-center justify-between">
              <div className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Request Details
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md font-medium">{selectedRequest.userName}</span>
                <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-md font-medium">{selectedRequest.employeeCode}</span>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-md font-medium">Dept: {selectedRequest.userDept}</span>
                <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md font-medium">Session: {selectedRequest.session}</span>
              </div>
            </div>
          </DialogHeader>
          <div className="max-h-[70vh] overflow-y-hidden">
            <KraInformation
              showSubmitBtn={false}
              showDraftBtn={false}
              rows={rows}
              formMode={isEditMode ? 'edit' : 'view'}
              setRows={setRows}
              handleSubmit={() => {}}
              handleSaveDraft={() => {}}
            />
          </div>
          {activeTab === 'Received' && (
            <div className="gap-3 flex justify-end">
              <Button
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => {
                  setActionType('approve');
                  setConfirmOpen(true);
                }}
              >
                Approve
              </Button>
              <Button
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => {
                  setActionType('reject');
                  setConfirmOpen(true);
                }}
              >
                Reject
              </Button>
              {isEditMode && (
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-white" onClick={() => handleSaveDraftKra(rows)}>
                  Save as Draft
                </Button>
              )}
              <Button
                className={`${isEditMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-600 hover:bg-gray-700 text-white'}`}
                onClick={() => setIsEditMode(!isEditMode)}
              >
                {isEditMode ? 'Cancel' : 'Edit'}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{actionType === 'approve' ? 'Approve Request' : 'Reject Request'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-gray-600">Please provide your remarks before proceeding.</p>
            <Textarea
              placeholder="Enter remarks..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>
          <DialogFooter className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              className={actionType === 'approve' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}
              onClick={handleConfirm}
              disabled={!remarks.trim()}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default KRARequestDialog;
