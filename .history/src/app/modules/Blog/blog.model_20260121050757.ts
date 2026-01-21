import { Schema, model } from 'mongoose';
import { BlogModel, TBlog } from './blog.interface';

const blogSchema = new Schema<TBlog, BlogModel>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    content: { type: String, required: true },
    image: { type: String, required: true },
    category: {
      type: String,
      enum: ['News', 'Updates', 'Guide', 'Others'],
      default: 'News',
      index: true,
    },
    author: { type: String, default: 'Admin' },
    isPublished: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

// Soft delete middleware
blogSchema.pre('find', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

export const Blog = model<TBlog, BlogModel>('Blog', blogSchema);
