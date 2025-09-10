import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

type Post = { userId: number; id: number; title: string; body: string };

interface PostsState {
    posts: Post[];
	setPosts: (posts: Post[]) => void;
}

export const usePostsStore = create<PostsState>()(
	devtools((set) => ({
		posts: [],
		setPosts: (posts) => set({ posts }),
	}), { name: 'PostsStore' })
);