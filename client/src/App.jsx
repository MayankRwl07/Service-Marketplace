import { Routes, Route } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Home/Landing';
import About from './pages/Home/About';
import NotFound from './pages/Home/NotFound';

import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import ResetPassword from './pages/Auth/ResetPassword';

import ServiceList from './pages/Services/ServiceList';
import ServiceDetail from './pages/Services/ServiceDetail';
import Checkout from './pages/Services/Checkout';
import CheckoutSuccess from './pages/Services/CheckoutSuccess';
import CheckoutCancel from './pages/Services/CheckoutCancel';

import CustomerOverview from './pages/Customer/Overview';
import MyOrders from './pages/Customer/MyOrders';
import CustomerProfile from './pages/Customer/Profile';

import MerchantDashboard from './pages/Merchant/Dashboard';
import MerchantProfile from './pages/Merchant/MerchantProfile';
import ManageServices from './pages/Merchant/ManageServices';
import MerchantOrders from './pages/Merchant/ManageOrders';

import AdminDashboard from './pages/Admin/Dashboard';
import ManageUsers from './pages/Admin/ManageUsers';
import ManageMerchants from './pages/Admin/ManageMerchants';
import AdminOrders from './pages/Admin/ManageOrders';
import ManageCategories from './pages/Admin/ManageCategories';

const customerLinks = [
  { to: '/customer', label: 'Overview', end: true },
  { to: '/customer/orders', label: 'My orders' },
  { to: '/customer/profile', label: 'Profile' },
];

const merchantLinks = [
  { to: '/merchant', label: 'Dashboard', end: true },
  { to: '/merchant/profile', label: 'Business profile' },
  { to: '/merchant/services', label: 'Services' },
  { to: '/merchant/orders', label: 'Orders' },
];

const adminLinks = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/merchants', label: 'Merchants' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/categories', label: 'Categories' },
];

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServiceList />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute roles={['customer']}>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route path="/checkout/success" element={<CheckoutSuccess />} />
        <Route path="/checkout/cancel" element={<CheckoutCancel />} />

        {/* Customer dashboard */}
        <Route
          path="/customer"
          element={
            <ProtectedRoute roles={['customer']}>
              <DashboardLayout title="My account" links={customerLinks} />
            </ProtectedRoute>
          }
        >
          <Route index element={<CustomerOverview />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="profile" element={<CustomerProfile />} />
        </Route>

        {/* Merchant dashboard */}
        <Route
          path="/merchant"
          element={
            <ProtectedRoute roles={['merchant']}>
              <DashboardLayout title="Merchant panel" links={merchantLinks} />
            </ProtectedRoute>
          }
        >
          <Route index element={<MerchantDashboard />} />
          <Route path="profile" element={<MerchantProfile />} />
          <Route path="services" element={<ManageServices />} />
          <Route path="orders" element={<MerchantOrders />} />
        </Route>

        {/* Admin dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={['admin']}>
              <DashboardLayout title="Admin panel" links={adminLinks} />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="merchants" element={<ManageMerchants />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="categories" element={<ManageCategories />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
