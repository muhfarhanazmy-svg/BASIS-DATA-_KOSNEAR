import { Outlet, useNavigate } from 'react-router';
import { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import Navbar from './Navbar';

export default function StudentLayout() {
  const { currentUser } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== 'student') return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
