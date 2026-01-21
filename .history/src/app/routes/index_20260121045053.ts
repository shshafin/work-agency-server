import { Router } from 'express';
import { AuthRoutes } from '../modules/Auth/auth.route';
import { UserRoutes } from '../modules/User/user.route';
import { ApplicationRoutes } from '../modules/Application/application.route';
import { JobRoutes } from '../modules/Job/job.route';
import { TeamRoutes } from '../modules/Team/team.route';
import { FaqRoutes, WorkerRequestRoutes } from '../modules/WorkerRequest/work.route';
import { ResourceRoutes } from '../modules/Resource/resource.route';
import { ContactRoutes } from '../modules/Contact/contact.route';
import { SiteSettingRoutes } from '../modules/SiteSettings/siteSetting.route';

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
    path: '/teams',
    route: TeamRoutes,
  },
  {
    path: '/worker-requests',
    route: WorkerRequestRoutes,
  },
  {
    path: '/resources',
    route: ResourceRoutes,
  },
  {
    path: '/contacts',
    route: ContactRoutes,
  },
  {
    path: '/site-settings',
    route: SiteSettingRoutes,
  },
];

// route loop
moduleRoute.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
