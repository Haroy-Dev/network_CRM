import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext';
import { CustomerProvider } from './context/CustomerContext';
import { CustomerList } from './components/CustomerList';
import { CustomerFormPage } from './pages/CustomerFormPage';
import { CustomerEditPage } from './pages/CustomerEditPage';
import { UserManagementPage } from './pages/UserManagementPage';
import { LoginPage } from './pages/LoginPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <CustomerProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <div className="min-h-screen bg-gray-50">
                      <div className="container mx-auto px-4 py-8">
                        <CustomerList />
                      </div>
                    </div>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/new"
                element={
                  <ProtectedRoute>
                    <CustomerFormPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customer/edit/:id"
                element={
                  <ProtectedRoute>
                    <CustomerEditPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/users"
                element={
                  <AdminRoute>
                    <UserManagementPage />
                  </AdminRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </CustomerProvider>
      </UserProvider>
    </AuthProvider>
  );
}

export default App;
