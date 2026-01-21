import { Router } from 'express';
import { AuthRoutes } from '../modules/Auth/auth.route';
import { UserRoutes } from '../modules/User/user.route';
import { ApplicationRoutes } from '../modules/Application/application.route';
import { JobRoutes } from '../modules/Job/job.route';
import { WorkerRequestRoutes } from '../modules/WorkerRequest/work.route';
import { BlogRoutes, ResourceRoutes } from '../modules/Blog/blog.route';
import { ContactRoutes } from '../modules/Contact/contact.route';
import { SettingsRoutes } from '../modules/SiteSettings/siteSetting.route';
import { NewsletterRoutes } from '../modules/Newsletter/newsletter.route';

const router = Router();

const moduleRoute = [
  {
    path: '/auth',
    route: AuthRoutes,
  },
  {
    path: '/users',
    route: UserRoutes,
  },
  {
    path: '/applications',
    route: ApplicationRoutes,
  },
  {
    path: '/jobs',
    route: JobRoutes,
  },
  {
    path: '/newsletters',
    route: NewsletterRoutes,
  },
  {
    path: '/worker-requests',
    route: WorkerRequestRoutes,
  },
  {
    path: '/blogs',
    route: BlogRoutes,
  },
  {
    path: '/contacts',
    route: ContactRoutes,
  },
  {
    path: '/settings',
    route: SettingsRoutes,
  },
];

// route loop
moduleRoute.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
