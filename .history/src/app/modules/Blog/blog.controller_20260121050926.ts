import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { BlogService } from './blog.service';
import handleFileUpload from '../../helpers/handleImageUpload';


const createBlog = catchAsync(async (req, res) => {
  let blogData = req.body;
  if (req.body.data) {
    blogData = JSON.parse(req.body.data);
  }

  // ইমেজ আপলোড হ্যান্ডেল করা
  const imageUrl = await handleFileUpload(req);
  if (!imageUrl) {
    throw new Error('Blog image is required!');
  }
  blogData.image = imageUrl;

  const result = await BlogService.createBlogIntoDB(blogData);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Blog created successfully',
    data: result,
  });
});

const getAllBlogs = catchAsync(async (req, res) => {
  const result = await BlogService.getAllBlogsFromDB(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Blogs retrieved successfully',
    meta: result.meta,
    data: result.result,
  });
});

const getSingleBlog = catchAsync(async (req, res) => {
  const { slug } = req.params;
  const result = await BlogService.getSingleBlogBySlugFromDB(slug);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Blog retrieved successfully',
    data: result,
  });
});

const updateBlog = catchAsync(async (req, res) => {
  const { id } = req.params;
  let updateData = req.body;
  if (req.body.data) {
    updateData = JSON.parse(req.body.data);
  }

  if (req.file) {
    const imageUrl = await handleFileUpload(req);
    if (imageUrl) updateData.image = imageUrl;
  }

  const result = await BlogService.updateBlogIntoDB(id, updateData);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Blog updated successfully',
    data: result,
  });
});

const deleteBlog = catchAsync(async (req, res) => {
  const { id } = req.params;
  await BlogService.deleteBlogFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Blog deleted successfully',
    data: null,
  });
});

export const BlogController = {
  createBlog,
  getAllBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
};
