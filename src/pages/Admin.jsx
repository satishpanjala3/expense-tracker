import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaUserClock,
  FaWallet,
  FaUser,
} from "react-icons/fa";

import AdminCard from "../components/admin/AdminCard";
import AddUserCard from "../components/admin/AddUserCard";

const Admin = () => {

  const navigate = useNavigate();

  return (

    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold text-slate-800">
          Admin
        </h1>

        <p className="text-gray-500 mt-2">
          Manage members, expenses and room settings.
        </p>

      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <AdminCard
          title="Total Members"
          value="15"
          icon={FaUsers}
          color="bg-blue-600"
          onClick={() => navigate("/members")}
        />

        <AdminCard
          title="Pending Expenses"
          value="3"
          icon={FaUserClock}
          color="bg-orange-500"
          onClick={() => navigate("/admin/pending")}
        />

        <AdminCard
          title="Accounts"
          value="Open"
          icon={FaWallet}
          color="bg-green-600"
          onClick={() => navigate("/accounts")}
        />

        <AdminCard
          title="Profile"
          value="Open"
          icon={FaUser}
          color="bg-yellow-600"
          onClick={() => navigate("/profile")}
        />

      </div>

      {/* Add User */}

      <AddUserCard
        onClick={() => navigate("/admin/add-user")}
      />

    </div>

  );

};

export default Admin;