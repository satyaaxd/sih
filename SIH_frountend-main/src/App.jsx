import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { BlockchainProvider } from "./context/BlockchainContext";

// Layout
import { DashboardLayout } from "./components/Layout/DashboardLayout";
import { ProtectedRoute } from "./components/Layout/ProtectedRoute";

// Public Pages
import { HomePage } from "./pages/Public/HomePage";
import { ConnectWalletPage } from "./pages/Public/ConnectWalletPage";
import { AboutPage } from "./pages/Public/AboutPage";
import { FeaturesPage } from "./pages/Public/FeaturesPage";
import { HowItWorksPage } from "./pages/Public/HowItWorksPage";

// Admin Pages
import { AdminDashboard } from "./pages/Admin/AdminDashboard";
import { UsersPage } from "./pages/Admin/UsersPage";
import { UserDetailPage } from "./pages/Admin/UserDetailPage";
import { DIDManagementPage } from "./pages/Admin/DIDManagementPage";
import { RolesPermissionsPage } from "./pages/Admin/RolesPermissionsPage";
import { AssetsNFTPage } from "./pages/Admin/AssetsNFTPage";
import { AssetDetailPage } from "./pages/Admin/AssetDetailPage";
import { AuditLogsPage } from "./pages/Admin/AuditLogsPage";
import { ReportsPage } from "./pages/Admin/ReportsPage";
import { AdminSettingsPage } from "./pages/Admin/AdminSettingsPage";

// Manager Pages
import { ManagerDashboard } from "./pages/Manager/ManagerDashboard";
import { MyEmployeesPage } from "./pages/Manager/MyEmployeesPage";
import { ManagerAssetsPage } from "./pages/Manager/ManagerAssetsPage";
import { AccessRequestsPage } from "./pages/Manager/AccessRequestsPage";
import { ManagerVerifyPage } from "./pages/Manager/ManagerVerifyPage";
import { ManagerActivityPage } from "./pages/Manager/ManagerActivityPage";
import { ManagerSettingsPage } from "./pages/Manager/ManagerSettingsPage";

// Employee Pages
import { EmployeeDashboard } from "./pages/Employee/EmployeeDashboard";
import { MyIdentityPage } from "./pages/Employee/MyIdentityPage";
import { MyAssetsPage } from "./pages/Employee/MyAssetsPage";
import { MyAccessPage } from "./pages/Employee/MyAccessPage";
import { MyActivityPage } from "./pages/Employee/MyActivityPage";
import { EmployeeSettingsPage } from "./pages/Employee/EmployeeSettingsPage";

// Auditor Pages
import { AuditorDashboard } from "./pages/Auditor/AuditorDashboard";
import { AuditorVerifyPage } from "./pages/Auditor/AuditorVerifyPage";
import { EmployeeRecordsPage } from "./pages/Auditor/EmployeeRecordsPage";
import { AssetHistoryPage } from "./pages/Auditor/AssetHistoryPage";
import { BlockchainExplorerPage } from "./pages/Auditor/BlockchainExplorerPage";
import { AuditReportsPage } from "./pages/Auditor/AuditReportsPage";
import { AlertsPage } from "./pages/Auditor/AlertsPage";
import { AuditorSettingsPage } from "./pages/Auditor/AuditorSettingsPage";

export default function App() {
  return (
    <AuthProvider>
      <BlockchainProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/connect" element={<ConnectWalletPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <DashboardLayout title="Welcome back, Admin 👋" />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="users/:id" element={<UserDetailPage />} />
              <Route path="dids" element={<DIDManagementPage />} />
              <Route path="roles" element={<RolesPermissionsPage />} />
              <Route path="assets" element={<AssetsNFTPage />} />
              <Route path="assets/:id" element={<AssetDetailPage />} />
              <Route path="audit" element={<AuditLogsPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>

            {/* Manager Routes */}
            <Route
              path="/manager"
              element={
                <ProtectedRoute requiredRole="MANAGER">
                  <DashboardLayout title="Welcome back, Manager 👋" />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<ManagerDashboard />} />
              <Route path="employees" element={<MyEmployeesPage />} />
              <Route path="employees/:id" element={<UserDetailPage />} />
              <Route path="assets" element={<ManagerAssetsPage />} />
              <Route path="access-requests" element={<AccessRequestsPage />} />
              <Route path="verify" element={<ManagerVerifyPage />} />
              <Route path="activity" element={<ManagerActivityPage />} />
              <Route path="settings" element={<ManagerSettingsPage />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>

            {/* Employee Routes */}
            <Route
              path="/employee"
              element={
                <ProtectedRoute requiredRole="EMPLOYEE">
                  <DashboardLayout title="Welcome back, Satyaa 👋" />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<EmployeeDashboard />} />
              <Route path="identity" element={<MyIdentityPage />} />
              <Route path="assets" element={<MyAssetsPage />} />
              <Route path="access" element={<MyAccessPage />} />
              <Route path="activity" element={<MyActivityPage />} />
              <Route path="settings" element={<EmployeeSettingsPage />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>

            {/* Auditor Routes */}
            <Route
              path="/auditor"
              element={
                <ProtectedRoute requiredRole="AUDITOR">
                  <DashboardLayout title="Welcome back, Auditor 👋" />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AuditorDashboard />} />
              <Route path="verify" element={<AuditorVerifyPage />} />
              <Route path="employees" element={<EmployeeRecordsPage />} />
              <Route path="assets" element={<AssetHistoryPage />} />
              <Route path="blockchain" element={<BlockchainExplorerPage />} />
              <Route path="reports" element={<AuditReportsPage />} />
              <Route path="alerts" element={<AlertsPage />} />
              <Route path="settings" element={<AuditorSettingsPage />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </BlockchainProvider>
    </AuthProvider>
  );
}
