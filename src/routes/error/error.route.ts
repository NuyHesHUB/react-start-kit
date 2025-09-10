import { lazyRoute } from '@/utils/common/lazy-router.util';

const _notFound: RouteObjectWithPath = {
	path: '*',
	lazy: lazyRoute(() => import('@/pages/common/error/NotFound'))
};

const _errorPage: RouteObjectWithPath = {
	path: '/errorPage',
	lazy: lazyRoute(() => import('@/pages/common/error/PageError'))
};

const ErrorRoute = {
	notFound: _notFound,
	errorPage: _errorPage
} as const;

const ErrorRoutes = [
	_notFound,
	_errorPage
] satisfies readonly RouteObjectWithPath[];

export {
	ErrorRoute,
	ErrorRoutes
};