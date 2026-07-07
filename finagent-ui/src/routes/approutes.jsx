import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/login/login';
import Register from '../pages/register/register';
import ForgotPassword from '../pages/forgotpassword/forgotpassword';
import Onboarding from '../pages/onboarding/onboarding';
import DashboardLayout from '../layouts/dashboardlayout';
import Dashboard from '../pages/dashboard/dashboard';
import Tracking from '../pages/tracking/tracking';
import Coach from '../pages/coach/coach';
import Goals from '../pages/goals/goals';
import Reports from '../pages/reports/reports';
import Profile from '../pages/profile/profile';
import Settings from '../pages/settings/settings';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/onboarding" element={<Onboarding />} />

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/coach" element={<Coach />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
