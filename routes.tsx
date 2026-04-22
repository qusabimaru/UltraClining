import { createBrowserRouter } from 'react-router';
import Layout from './src/app/components/layout/Layouts';
import HomePage from './src/app/page/HomePage';
import ServicePage from './src/app/page/ServicePage';
import NotFound from './src/app/page/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'generalnaya-uborka', Component: ServicePage },
      { path: 'podderzhivayushchaya-uborka', Component: ServicePage },
      { path: 'uborka-posle-remonta', Component: ServicePage },
      { path: 'himchistka-mebeli', Component: ServicePage },
      { path: 'myte-okon', Component: ServicePage },
      { path: 'kommercheskaya-uborka', Component: ServicePage },
      { path: 'uborka-posle-pozara', Component: ServicePage },
      { path: '*', Component: NotFound },
    ],
  },
]);
