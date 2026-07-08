import React from 'react';
import ReactDOM from 'react-dom/client';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import { AuthProvider } from './context/AuthContext.jsx';
import AdminLayout from './components/admin/AdminLayout.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import Products from './pages/admin/Products.jsx';
import ProductForm from './pages/admin/ProductForm.jsx';
import Quotes from './pages/admin/Quotes.jsx';
import Employees from './pages/admin/Employees.jsx';
import Attendance from './pages/admin/Attendance.jsx';
import Salary from './pages/admin/Salary.jsx';

const initialPath = new URLSearchParams(window.location.search).get('path') || '/admin';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MemoryRouter initialEntries={[initialPath]}>
      <AuthProvider>
        <Routes>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="quotes" element={<Quotes />} />
            <Route path="employees" element={<Employees />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="salary" element={<Salary />} />
          </Route>
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  </React.StrictMode>
);
