import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLock } from "react-icons/fa";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../utils/toast";

import { changePassword } from "../api/profileApi";

const ChangePassword = () => {

  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {

    if (!currentPassword || !newPassword || !confirmPassword) {

      warningToast ("Please fill all fields.");

      return;

    }

    if (newPassword !== confirmPassword) {

      warningToast ("New password and Confirm password must match.");

      return;

    }

    if (newPassword.length < 6) {

      warningToast ("Password must be at least 6 characters.");

      return;

    }

    try {

      setLoading(true);

      const response = await changePassword({

        currentPassword,

        newPassword,

      });

      successToast (response.message || "Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      navigate("/profile");

    } catch (error) {

      console.error(error);

      errorToast (
        error.response?.data?.message ||
        "Failed to change password."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold">
          Change Password
        </h1>

        <p className="text-gray-500 mt-2">
          Update your account password.
        </p>

      </div>

      <div className="bg-white rounded-2xl shadow-md p-8 max-w-2xl">

        <div className="space-y-6">

          <div>

            <label className="block mb-2 font-medium">
              Current Password
            </label>

            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              New Password
            </label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border rounded-lg p-3"
            />

          </div>

        </div>

        <div className="flex justify-end gap-4 mt-10">

          <button
            onClick={() => navigate("/profile")}
            className="px-6 py-3 rounded-lg bg-gray-300 hover:bg-gray-400"
            disabled={loading}
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white disabled:bg-blue-300"
          >
            <FaLock />

            {loading ? "Updating..." : "Change Password"}

          </button>

        </div>

      </div>

    </div>

  );

};

export default ChangePassword;