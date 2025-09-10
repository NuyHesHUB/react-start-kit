import { useSuspenseQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';

const PostsData = () => {
    type Post = { userId: number; id: number; title: string; body: string };
	
    const getPosts = async (): Promise<Post[]> => {
    	const res = await axios.get('https://dummyjson.com/posts?delay=2000');
    	return res.data.posts;
    };

    console.log('PostsData 렌더링 - useSuspenseQuery 실행');

    const { data } = useSuspenseQuery<Post[], Error>({
    	queryKey: ['testPosts'],
    	queryFn: getPosts,
    	// gcTime: 0,               
    	// staleTime: 0,
    });
    
    return (
    	<React.Fragment>
    		{ 
    			data && data.map(post => (
    				<div key={post.id} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
    					<h3>{post.title}</h3>
    				</div>
    			)) 
    		}
    	</React.Fragment>
    );
};

const PostsPage = () => {
	return (
		<div>
			<h1>Posts 페이지</h1>
			<p>페이지가 즉시 렌더링되었습니다!</p>
			<p>이제 데이터를 불러옵니다...</p>
			<PostsData />
		</div>
	);
};

export default PostsPage;