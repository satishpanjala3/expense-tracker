import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSave } from "react-icons/fa";

import {
  getProfile,
  updateProfile,
} from "../api/profileApi";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../utils/toast";

const EditProfile = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    roomName: "",
    role: "",
    status: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {

    try {

      const data = await getProfile();

      setProfile(data);

    } catch (error) {

      console.error(error);

      errorToast ("Failed to load profile.");

    } finally {

      setLoading(false);

    }

  };

  const handleChange = (e) => {

    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

const handleSave = async () => {

  try {

    await updateProfile({

      name: profile.name,

      phone: profile.phone,

    });

    if (profile.role === "ADMIN") {

      await updateRoom({

        name: profile.roomName,

      });

    }

    successToast ("Profile updated successfully.");

    navigate("/profile");

  } catch (error) {

    console.error(error);

    errorToast ("Failed to update profile.");

  }

};

  if (loading) {

    return (
      <div className="text-center py-10 text-lg">
        Loading...
      </div>
    );

  }

  const isAdmin = profile.role === "ADMIN";

  return (

    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">
          Edit Profile
        </h1>

        <p className="text-gray-500 mt-2">
          Update your profile information.
        </p>

      </div>

      {/* Form */}

      <div className="bg-white rounded-2xl shadow-md p-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Name */}

          <div>

            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

          </div>

          {/* Email */}

          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              value={profile.email}
              readOnly
              className="w-full border rounded-lg p-3 bg-slate-100"
            />

          </div>

          {/* Phone */}

          <div>

            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

          </div>

          {/* Role */}

          <div>

            <label className="block mb-2 font-medium">
              Role
            </label>

            <input
              value={profile.role}
              readOnly
              className="w-full border rounded-lg p-3 bg-slate-100"
            />

          </div>

          {/* Room */}

          <div>

            <label className="block mb-2 font-medium">
              Room Name
            </label>

            <input
    type="text"
    name="roomName"
    value={profile.roomName}
    onChange={handleChange}
    readOnly={!isAdmin}
    className={`w-full border rounded-lg p-3 ${
        !isAdmin ? "bg-slate-100" : ""
    }`}
/>

          </div>

          {/* Status */}

          <div>

            <label className="block mb-2 font-medium">
              Status
            </label>

            <input
              value={profile.status}
              readOnly
              className="w-full border rounded-lg p-3 bg-slate-100"
            />

          </div>

        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-4 mt-10">

          <button
            onClick={() => navigate("/profile")}
            className="px-6 py-3 bg-gray-300 hover:bg-gray-400 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
          >
            <FaSave />
            Save Changes
          </button>

        </div>

      </div>

    </div>

  );

};

export default EditProfile;