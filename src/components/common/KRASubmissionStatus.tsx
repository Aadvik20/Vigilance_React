import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, Calendar } from 'lucide-react';

const KRASubmissionStatus = ({ isSubmitted = true }) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // JS months are 0-based
  const sessionYear = month >= 4 ? `${year}-${year + 1}` : `${year - 1}-${year}`;
  if (!isSubmitted) {
    return null;
  }
  return (
    <div className="w-full mx-auto p-4">
      <Alert className="border-green-200 bg-green-50 text-green-800">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertDescription className="flex flex-col gap-2">
          <div className="font-semibold text-green-900">KRA Already Submitted</div>
          <div className="text-sm">
            You have already submitted your Key Result Areas (KRA) for the current session
            <span className="font-medium inline-flex items-center gap-1 ml-1">
              <Calendar className="h-3 w-3" />
              {sessionYear}
            </span>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
};
export default KRASubmissionStatus;
