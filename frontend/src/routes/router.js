import { createRouter, createRoute, createRootRoute, redirect } from '@tanstack/react-router';
import { useAuthStore } from '../store/authStore';
import RootLayout from '../components/RootLayout';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import FormPage from '../pages/form/FormPage';
import FormListPage from '../pages/FormListPage';

const rootRoute = createRootRoute({ component: RootLayout });

const authGuard = () => {
  const isAuthenticated = useAuthStore.getState().isAuthenticated;
  if (!isAuthenticated) throw redirect({ to: '/login' });
};

const guestGuard = () => {
  const isAuthenticated = useAuthStore.getState().isAuthenticated;
  if (isAuthenticated) throw redirect({ to: '/dashboard' });
};

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  beforeLoad: guestGuard,
  component: LoginPage,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  beforeLoad: guestGuard,
  component: RegisterPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  beforeLoad: authGuard,
  component: DashboardPage,
});

const formRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/form',
  beforeLoad: authGuard,
  component: FormPage,
});

const formListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/forms',
  beforeLoad: authGuard,
  component: FormListPage,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => { throw redirect({ to: '/dashboard' }); },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  dashboardRoute,
  formRoute,
  formListRoute,
]);

export const router = createRouter({ routeTree });
