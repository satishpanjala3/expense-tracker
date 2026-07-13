import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserEdit,
  FaKey,
  FaUserCircle,
} from "react-icons/fa";

import { getProfile } from "../api/profileApi";

const Profile = () => {

  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadProfile();

  }, []);

  const loadProfile = async () => {

    try {

      const data = await getProfile();

      setProfile(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div className="text-center py-10 text-lg">
        Loading Profile...
      </div>
    );

  }

  if (!profile) {

    return (
      <div className="text-center py-10 text-red-500">
        Failed to load profile.
      </div>
    );

  }

  const isAdmin = profile.role === "ADMIN";

  return (

    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">
          My Profile
        </h1>

        <p className="text-gray-500 mt-2">
          View your account information.
        </p>

      </div>

      {/* Profile Card */}

      <div className="bg-white rounded-2xl shadow-md p-8">

        <div className="flex flex-col md:flex-row gap-8 items-center">

          {/* Avatar */}

          <div className="bg-blue-100 rounded-full p-8">

            <FaUserCircle
              size={90}
              className="text-blue-600"
            />

          </div>

          {/* Details */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">

            <div>

              <label className="text-sm text-gray-500">
                Full Name
              </label>

              <p className="text-lg font-semibold">
                {profile.name}
              </p>

            </div>

            <div>

              <label className="text-sm text-gray-500">
                Email
              </label>

              <p className="text-lg font-semibold">
                {profile.email}
              </p>

            </div>

            <div>

              <label className="text-sm text-gray-500">
                Phone Number
              </label>

              <p className="text-lg font-semibold">
                {profile.phone}
              </p>

            </div>

            <div>

              <label className="block text-sm text-gray-500 mb-2">
                Role
              </label>

              <span
                className={`inline-flex px-4 py-1.5 rounded-full text-sm font-semibold text-white ${
                  profile.role === "ADMIN"
                    ? "bg-purple-600"
                    : "bg-blue-600"
                }`}
              >
                {profile.role}
              </span>

            </div>

            <div>

              <label className="text-sm text-gray-500">
                Room Name
              </label>

              <p className="text-lg font-semibold">
                {profile.roomName}
              </p>

            </div>

            <div>

              <label className="block text-sm text-gray-500 mb-2">
                Status
              </label>

              <span
                className={`inline-flex px-4 py-1.5 rounded-full text-sm font-semibold text-white ${
                  profile.status === "ACTIVE"
                    ? "bg-green-600"
                    : "bg-red-600"
                }`}
              >
                {profile.status}
              </span>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="flex justify-end gap-4 mt-10">

          <button
            onClick={() => navigate("/profile/edit")}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white"
          >
            <FaUserEdit />
            Edit Profile
          </button>

          <button
            onClick={() => navigate("/profile/change-password")}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
          >
            <FaKey />
            Change Password
          </button>

        </div>

      </div>

    </div>

  );

};

export default Profile;