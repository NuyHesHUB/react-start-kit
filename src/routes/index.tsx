import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import Layout from '@/pages/Layout';
import { ErrorRoutes } from '@/routes/error/error.route';
import { HomeRoutes } from '@/routes/home.route';
import { PostsRoutes } from '@/routes/posts.route';
import { PATHS } from './paths';

const RootRoute: RouteObject = {
	path: PATHS.ROOT,
	element: <Layout />,
	children: [
		...HomeRoutes,
		...PostsRoutes,
		...ErrorRoutes
	] as RouteObject[]
};

const routes: RouteObject[] = [ RootRoute ];

function _createBrowserRouter() {
	const routerOptions: Parameters<typeof createBrowserRouter>[1] = {
		basename: import.meta.env.BASE_URL,
	};

	const _router = createBrowserRouter(routes, routerOptions);

	return _router;
}

const router = _createBrowserRouter();

export default router;