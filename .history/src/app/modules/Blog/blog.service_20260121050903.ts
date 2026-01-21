import httpStatus from 'http-status';
import AppError from '../../errors/appError';
import { TBlog } from './blog.interface';
import { Blog } from './blog.model';
import QueryBuilder from '../../builder/QueryBuilder';

const createBlogIntoDB = async (payload: TBlog) => {
  // টাইটেল থেকে স্লাগ জেনারেট করা (e.g. "Hello World" -> "hello-world")
  payload.slug = payload.title
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');

  const result = await Blog.create(payload);
  return result;
};

const getAllBlogsFromDB = async (query: Record<string, unknown>) => {
  const blogQuery = new QueryBuilder(Blog.find(), query)
    .search(['title', 'content'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await blogQuery.modelQuery;
  const meta = await blogQuery.countTotal();
  return { meta, result };
};

const getSingleBlogBySlugFromDB = async (slug: string) => {
  const result = await Blog.findOne({ slug });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, 'Blog not found!', 'Invalid slug');
  }
  return result;
};

const updateBlogIntoDB = async (id: string, payload: Partial<TBlog>) => {
  if (payload.title) {
    payload.slug = payload.title
      .toLowerCase()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  }

  const result = await Blog.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deleteBlogFromDB = async (id: string) => {
  const result = await Blog.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
  return result;
};

export const BlogService = {
  createBlogIntoDB,
  getAllBlogsFromDB,
  getSingleBlogBySlugFromDB,
  updateBlogIntoDB,
  deleteBlogFromDB,
};