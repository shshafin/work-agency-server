import { TContact } from './contact.interface';
import { Contact } from './contact.model';
import QueryBuilder from '../../builder/QueryBuilder';

const createContactIntoDB = async (payload: TContact) => {
  const result = await Contact.create(payload);
  return result;
};

const getAllContactsFromDB = async (query: Record<string, unknown>) => {
  const contactQuery = new QueryBuilder(Contact.find(), query)
    .search(['name', 'email', 'subject', 'message'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await contactQuery.modelQuery;
  const meta = await contactQuery.countTotal();
  return { meta, result };
};

const getSingleContactFromDB = async (id: string) => {
  const result = await Contact.findById(id);
  return result;
};

const updateContactStatusInDB = async (id: string, status: string) => {
  const result = await Contact.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true },
  );
  return result;
};

const deleteContactFromDB = async (id: string) => {
  const result = await Contact.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true },
  );
  return result;
};

export const ContactService = {
  createContactIntoDB,
  getAllContactsFromDB,
  updateContactStatusInDB,
  deleteContactFromDB,
  getSingleContactFromDB,
};
