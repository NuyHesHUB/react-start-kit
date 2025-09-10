import { lazy } from 'react';
import { PATHS } from './paths';

const PostsPage = lazy(() => import('@/test/PostsPage'));

const _posts: RouteObjectWithPath = {
	path: PATHS.POSTS,
	element: <PostsPage />
};

const PostsRoute = {
	posts: _posts,
} as const;

const PostsRoutes = [ 
	_posts
] satisfies readonly RouteObjectWithPath[];

export {
	PostsRoute,
	PostsRoutes
};