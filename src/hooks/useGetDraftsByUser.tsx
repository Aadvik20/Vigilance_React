import axiosInstance from '@/services/axiosInstance';
import { useState, useEffect } from 'react';

// Define type for response (adjust fields as per your API response)
interface DraftResponse {
  statusCode: number;
  message: string;
  data: any; // Replace `any` with proper type if known
}

export const useGetDraftsByUser = (userId: string, pkUserKra: any) => {
  const [data, setData] = useState<DraftResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get<DraftResponse>(`/KRAManagement/GetDraftsByUser/${userId}?PkUserId=${pkUserKra}`);
        setData(response.data);
        setLoading(false);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    if (userId && pkUserKra) {
      fetchDrafts();
    }
  }, [userId, pkUserKra]);

  return { data, loading, error };
};
