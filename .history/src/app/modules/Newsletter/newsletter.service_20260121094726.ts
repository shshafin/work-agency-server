import { TNewsletter } from './newsletter.interface';
import { Newsletter } from './newsletter.model';
import QueryBuilder from '../../builder/QueryBuilder';

const subscribeNewsletterIntoDB = async (payload: TNewsletter) => {
  const result = await Newsletter.findOneAndUpdate(
    { email: payload.email },
    { isSubscribed: true },
    { upsert: true, new: true },
  );
  return result;
};

const getAllSubscribersFromDB = async (query: Record<string, unknown>) => {
  const newsletterQuery = new QueryBuilder(Newsletter.find(), query)
    .search(['email'])
    .filter()
    .sort()
    .paginate();

  const result = await newsletterQuery.modelQuery;
  const meta = await newsletterQuery.countTotal();
  return { meta, result };
};

const deleteSubscriberFromDB = async (id: string) => {
  const result = await Newsletter.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true },
  );
  return result;
};

export const NewsletterService = {
  subscribeNewsletterIntoDB,
  getAllSubscribersFromDB,
  deleteSubscriberFromDB,
};
