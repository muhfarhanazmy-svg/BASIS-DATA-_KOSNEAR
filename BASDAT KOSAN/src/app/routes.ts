import { createBrowserRouter } from 'react-router';

import Root from './Root';
import LandingPage from './components/pages/LandingPage';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import StudentLayout from './components/layouts/StudentLayout';
import AdminLayout from './components/layouts/AdminLayout';
import StudentDashboard from './components/pages/StudentDashboard';
import SearchPage from './components/pages/SearchPage';
import KosDetailPage from './components/pages/KosDetailPage';
import BookingPage from './components/pages/BookingPage';
import BookingStatusPage from './components/pages/BookingStatusPage';
import ProfilePage from './components/pages/ProfilePage';
import AdminLoginPage from './components/pages/admin/AdminLoginPage';
import AdminDashboard from './components/pages/admin/AdminDashboard';
import AdminKosPage from './components/pages/admin/AdminKosPage';
import AdminKamarPage from './components/pages/admin/AdminKamarPage';
import AdminBookingPage from './components/pages/admin/AdminBookingPage';
import AdminKonfirmasiPage from './components/pages/admin/AdminKonfirmasiPage';
import AdminUsersPage from './components/pages/admin/AdminUsersPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: 'login', Component: LoginPage },
      { path: 'register', Component: RegisterPage },
      { path: 'cari-kos', Component: SearchPage },
      { path: 'kos/:id', Component: KosDetailPage },
      {
        Component: StudentLayout,
        children: [
          { path: 'dashboard', Component: StudentDashboard },
          { path: 'booking/:id', Component: BookingPage },
          { path: 'status-booking', Component: BookingStatusPage },
          { path: 'profil', Component: ProfilePage },
        ],
      },
      { path: 'admin/login', Component: AdminLoginPage },
      {
        path: 'admin',
        Component: AdminLayout,
        children: [
          { path: 'dashboard', Component: AdminDashboard },
          { path: 'kos', Component: AdminKosPage },
          { path: 'kamar', Component: AdminKamarPage },
          { path: 'booking', Component: AdminBookingPage },
          { path: 'konfirmasi', Component: AdminKonfirmasiPage },
          { path: 'users', Component: AdminUsersPage },
        ],
      },
    ],
  },
]);
