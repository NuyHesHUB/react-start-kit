import { lazyRoute } from '@/utils/common/lazy-router.util';
import { PATHS } from './paths';

const _home: RouteObjectWithPath = {
	path: PATHS.HOME,
	lazy: lazyRoute(() => import('@/App')),
};

const HomeRoute = {
	home: _home
} as const;

const HomeRoutes: readonly RouteObjectWithPath[] = [
	_home
] as const;

export {
	HomeRoute,
	HomeRoutes
};