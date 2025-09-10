import { useNavigate } from 'react-router-dom';
import { PATHS } from '@/routes/paths';

const Header = () => {
	const navigate = useNavigate();
	return (
		<header style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
			<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
				<h2>My App</h2>
				<ul style={{ listStyle: 'none', display: 'flex', gap: '10px' }}>
					<li><button type='button' onClick={() => void navigate(PATHS.HOME)}>홈 이동</button></li>
					<li><button type='button' onClick={() => void navigate(PATHS.POSTS)}>포스트 이동</button></li>
				</ul>
			</div>
		</header>
	);
};

export default Header;