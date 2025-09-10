import viteLogo from '/vite.svg';
import './App.css';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import reactLogo from './assets/react.svg';
import { PostsRoute } from './routes/posts.route';

dayjs.extend(relativeTime);

function App() {
	const navigate = useNavigate();
	const [count, setCount] = useState(0);
	const testDayJs = dayjs('2025-09-03');
	return (
		<React.Fragment>
			<div>
				<a href='https://vite.dev' target='_blank' rel='noreferrer'>
					<img src={viteLogo} className='logo' alt='Vite logo' />
				</a>
				<a href='https://react.dev' target='_blank' rel='noreferrer'>
					<img src={reactLogo} className='logo react' alt='React logo' />
				</a>
			</div>
			<h1>Vite + React</h1>
			<div className='card'>
				<button onClick={() => setCount((count) => count + 1)}>
					count is {count}
				</button>
				<p>
					Edit <code>src/App.tsx</code> and save to test HMR
				</p>
			</div>
			<p className='read-the-docs'>
				Click on the Vite and React logos to learn more
			</p>
			<button type='button' onClick={() => navigate(PostsRoute.posts.path)}>Go to </button>
			<div>
				<p>원본: {testDayJs.toString()}</p>
				<p>포맷: {testDayJs.format('YYYY-MM-DD')}</p>
				<p>요일: {testDayJs.format('dddd')}</p>
				<p>현재와의 차이: {testDayJs.fromNow()}</p>
			</div>
		</React.Fragment>
	);
}

export default App;
