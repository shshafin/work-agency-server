import { Response } from 'express';

// মেটা ডাটার জন্য আলাদা টাইপ ডিফাইন করে রাখা ভালো
type TMeta = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
};

type TResponse<T> = {
  statusCode: number;
  success: boolean;
  message?: string;
  meta?: TMeta; // 👈 এখানে meta অপশনাল হিসেবে যোগ করা হয়েছে
  data: T;
};

const sendResponse = <T>(res: Response, data: TResponse<T>) => {
  res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    meta: data.meta || null, // 👈 যদি মেটা না থাকে তবে null দেখাবে বা চাইলে লাইনটি বাদ দিতে পারিস
    data: data.data,
  });
};

export default sendResponse;