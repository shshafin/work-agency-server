import express from 'express';
import auth from '../../middlewares/auth';
import { upload } from '../../utils/sendImageToCloudinary';
import { BlogController } from './blog.controller';
import validateRequest from '../../middlewares/validateRequest';
import { BlogValidation } from './blog.validation';

const router = express.Router();

// ১. পাবলিক রুট
router.get('/', BlogController.getAllBlogs);
router.get('/:slug', BlogController.getSingleBlog);

// ২. অ্যাডমিন রুট (ইমেজ আপলোডসহ)
router.post(
  '/',
  auth('super_admin', 'admin'),
  upload.single('file'), // 'file' কি-তে ইমেজ আসবে
  (req, res, next) => {
    if (req.body.data) req.body = JSON.parse(req.body.data);
    next();
  },
  validateRequest(BlogValidation.createBlogValidationSchema),
  BlogController.createBlog,
);

router.patch(
  '/:id',
  auth('super_admin', 'admin'),
  upload.single('file'),
  (req, res, next) => {
    if (req.body.data) req.body = JSON.parse(req.body.data);
    next();
  },
  validateRequest(BlogValidation.updateBlogValidationSchema),
  BlogController.updateBlog,
);

router.delete('/:id', auth('super_admin', 'admin'), BlogController.deleteBlog);

export const BlogRoutes = router;
