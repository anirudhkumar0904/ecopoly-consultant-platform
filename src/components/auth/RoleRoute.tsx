import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Loader2 } from 'lucide-react';

interface RoleRouteProps {
  allowedRoles: string[];
}

export function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const { isAuthenticated, isLoading, role } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <Loader2 className="h-10 w-10 text-emerald-500 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!role || !allowedRoles.includes(role)) {
    // Redirect authenticated users trying to access unauthorized routes back to their correct dashboard
    return <Navigate to={role === 'admin' ? '/admin' : '/learning'} replace />;
  }

  return <Outlet />;
}

export const AdminRoute = () => <RoleRoute allowedRoles={['admin', 'superadmin']} />;
export const ConsultantRoute = () => <RoleRoute allowedRoles={['consultant', 'admin', 'superadmin']} />;
export const SuperAdminRoute = () => <RoleRoute allowedRoles={['superadmin']} />;
