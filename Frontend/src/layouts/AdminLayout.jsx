import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, BarChart3, Calendar, Wrench, Image, Receipt, Clock } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: BarChart3 },
    { path: '/admin/bookings', label: 'Bookings', icon: Calendar },
    { path: '/admin/services', label: 'Services', icon: Wrench },
    { path: '/admin/gallery', label: 'Gallery', icon: Image },
    { path: '/admin/invoices', label: 'Invoices', icon: Receipt },
    { path: '/admin/slots', label: 'Time Slots', icon: Clock },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen bg-dark text-light">
      <div
        className={`fixed md:static inset-y-0 left-0 w-64 bg-dark border-r border-primary/20 transform md:transform-none transition-transform z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-primary/20">
          <h1 className="text-2xl font-serif font-bold text-primary">Salon Admin</h1>
        </div>

        <nav className="p-6 space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded transition ${
                  isActive(item.path)
                    ? 'bg-primary/20 border border-primary text-primary'
                    : 'text-gray-400 hover:text-light hover:bg-primary/10'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full border-t border-primary/20 p-6">
          <p className="text-sm text-gray-400 mb-3">Logged in as</p>
          <p className="font-semibold mb-4 text-light">{user?.name || 'Admin'}</p>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded hover:bg-primary/30 transition font-semibold"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-dark border-b border-primary/20 p-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden text-light hover:text-primary"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h2 className="text-xl font-semibold">Admin Panel</h2>
          <div />
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6">
            <Outlet />
          </div>
        </div>
      </div>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 md:hidden z-30"
        />
      )}
    </div>
  );
}

export default AdminLayout;