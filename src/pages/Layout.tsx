import { Suspense } from 'react';
import * as React from 'react';
import { Outlet, ScrollRestoration, useLocation  } from 'react-router-dom';
import Header from '@/pages/common/Header';

/**
 * @description 레이아웃 컴포넌트
 * @author Jayden
 * @since 2025-09-09
 * @version 1.0.0
 * @example
 * ```tsx
 * <Layout>
 *     <Header />
 *     <Suspense fallback={<div>Loading...</div>}>
 *         <Outlet />
 *     </Suspense>
 *     <Footer />
 *     <ScrollRestoration />
 * </Layout>
 * ```
 * @note 이 컴포넌트는 애플리케이션의 공통 레이아웃을 정의합니다.
 * 	 Header, Footer, 및 동적 콘텐츠를 위한 Outlet을 포함합니다.
 * 	 Suspense를 사용하여 비동기 로딩 상태를 처리합니다.
 * @warning 이 컴포넌트는 React Router의 Outlet을 사용하므로,
 * 	 반드시 라우터 컨텍스트 내에서 사용되어야 합니다.
 *
 */
function Layout (): React.JSX.Element {
	const location = useLocation();
	return (
		<React.Fragment>
			<Header />
    		<Suspense key={location.key} fallback={<div>Loading...</div>}>
    			<Outlet />
    		</Suspense>
			<ScrollRestoration />
		</React.Fragment>
	);
};

export default Layout;