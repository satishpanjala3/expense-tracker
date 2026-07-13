import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaMoneyBillWave,
} from "react-icons/fa";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../utils/toast";

import DashboardCard from "../components/dashboard/DashboardCard";
import AddExpenseCard from "../components/dashboard/AddExpenseCard";
import { getDashboard } from "../api/dashboardApi";

const Dashboard = () => {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({

    roomName: "",

    totalMembers: 0,

    activeMembers: 0,

    pendingRequests: 0,

    totalExpenses: 0,

    currentMonthExpenses: 0,

  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadDashboard();

  }, []);

  const loadDashboard = async () => {

    try {

      const data = await getDashboard();

      setDashboard(data);

    } catch (error) {

      console.error(error);

      errorToast ("Failed to load dashboard.");

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="text-center py-10">

        Loading Dashboard...

      </div>

    );

  }

  return (

    <div>

      <h1
        className="text-3xl font-bold mb-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        Dashboard
      </h1>

      <p className="text-gray-500 mb-8">

        {dashboard.roomName}

      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        <DashboardCard
          title="Members"
          value={dashboard.totalMembers}
          subtitle="Active Members"
          subValue={dashboard.activeMembers}
          icon={FaUsers}
          bgColor="bg-blue-600"
          onClick={() => navigate("/members")}
        />

        <DashboardCard
          title="Expenses"
          value={`₹${dashboard.totalExpenses}`}
          subtitle="Current Month"
          subValue={`₹${dashboard.currentMonthExpenses}`}
          icon={FaMoneyBillWave}
          bgColor="bg-green-600"
          onClick={() => navigate("/expenses")}
        />

      </div>

      <AddExpenseCard
        onClick={() => navigate("/expenses/add")}
      />

    </div>

  );

};

export default Dashboard;