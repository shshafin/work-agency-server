import { Model } from 'mongoose';

export type TWorkerRequest = {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry:
    | 'Agriculture'
    | 'Construction'
    | 'Logistics'
    | 'HoReCa'
    | 'Production'
    | 'Others';
  workerType: string; 
  numberOfWorkers: number;
  description?: string;
  status: 'pending' | 'contacted' | 'resolved';
  isDeleted: boolean;
};

export interface WorkerRequestModel extends Model<TWorkerRequest> {}
