import { Faq } from './work.model';
import { IFaq } from './work.interface';

const createFaqIntoDB = async (payload: IFaq) => {
  return await Faq.create(payload);
};

const getAllFaqsFromDB = async () => {
  return await Faq.find().sort({ createdAt: -1 });
};

const deleteFaqFromDB = async (id: string) => {
  return await Faq.findByIdAndDelete(id);
};

export const FaqService = {
  createFaqIntoDB,
  getAllFaqsFromDB,
  deleteFaqFromDB,
};
