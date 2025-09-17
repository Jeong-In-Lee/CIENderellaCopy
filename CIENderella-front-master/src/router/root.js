import { Suspense, lazy } from 'react';
import Fetching from '../components/Fetching';
const { createBrowserRouter } = require('react-router-dom');

const Loading = <Fetching />;

const RootPortal = lazy(() => import('../pages/RootPortalPage'));
const Main = lazy(() => import('../pages/MainPage'));
const Auth = lazy(() => import('../pages/AuthPage'));
const Kiosk = lazy(() => import('../pages/KioskPage'));
const Cinderella = lazy(() => import('../pages/CinderellaPage'));
const Template = lazy(() => import('../pages/TemplatePage'));

const root = createBrowserRouter([
	{
		path: '',
		element: (
			<Suspense fallback={Loading}>
				<RootPortal />
			</Suspense>
		),
	},
	{
		path: 'main',
		element: (
			<Suspense fallback={Loading}>
				<Main />
			</Suspense>
		),
	},
	{
		path: 'auth',
		element: (
			<Suspense fallback={Loading}>
				<Auth />
			</Suspense>
		),
	},
	{
		path: 'kiosk',
		element: (
			<Suspense fallback={Loading}>
				<Kiosk />
			</Suspense>
		),
	},
	{
		path: 'cinderella',
		element: (
			<Suspense fallback={Loading}>
				<Cinderella />
			</Suspense>
		),
	},
	{
		path: 'template',
		element: (
			<Suspense fallback={Loading}>
				<Template />
			</Suspense>
		),
	},
]);

export default root;
