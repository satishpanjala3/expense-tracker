import { Routes, Route } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";

import Login from "../pages/Login";
import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Reports from "../pages/Reports";
import Expenses from "../pages/Expenses";
import TotalExpenses from "../pages/TotalExpenses";
import CurrentMonthExpenses from "../pages/CurrentMonthExpenses";
import AddExpense from "../pages/AddExpense";
import Admin from "../pages/Admin";
import PendingRequests from "../pages/PendingRequests";
import AddUser from "../pages/AddUser";
import Profile from "../pages/Profile";
import EditProfile from "../pages/EditProfile";
import ChangePassword from "../pages/ChangePassword";
import Members from "../pages/Members";
import EditMember from "../pages/EditMember";
import ProtectedRoute from "./ProtectedRoute";
import Accounts from "../pages/Accounts"

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes */}

      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={<Login />}
        />
      </Route>

      {/* Protected Routes */}

      <Route element={<ProtectedRoute />}>

        <Route element={<MainLayout />}>

          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/members"
            element={<Members />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />
          <Route
            path="/profile/edit"
            element={<EditProfile />}
          />
          <Route
            path="/members/edit/:id"
            element={<EditMember />}
          />

          <Route
            path="/profile/change-password"
            element={<ChangePassword />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/expenses"
            element={<Expenses />}
          />
          <Route
            path="/expenses/edit/:id"
            element={<AddExpense />}
          />

          <Route
            path="/expenses/total"
            element={<TotalExpenses />}
          />

          <Route
            path="/expenses/current-month"
            element={<CurrentMonthExpenses />}
          />
          <Route path="/expenses/add" element={<AddExpense />} />

          <Route
            path="/admin"
            element={<Admin />}
          />

          <Route
            path="/admin/pending"
            element={<PendingRequests />}
          />

          <Route
            path="/admin/add-user"
            element={<AddUser />}
          />

          <Route
            path="/accounts"
            element={<Accounts />}
          />

        </Route>

      </Route>

    </Routes>
  );
};

export default AppRoutes;