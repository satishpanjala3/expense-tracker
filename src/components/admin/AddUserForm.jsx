import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import { addUser } from "../../api/userApi";

import {
  successToast,
  errorToast,
  warningToast,
} from "../../utils/toast";

const AddUserForm = () => {

  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  const [role, setRole] = useState("MEMBER");

  const [roomName, setRoomName] = useState("Satish's Room");

  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !role ||
      !roomName.trim()
    ) {

      warningToast ("Please fill all required fields.");

      return;

    }

    try {

      setSaving(true);

      await addUser({

        name: fullName,

        email,

        phone,

        role,

        roomName,

        status: "ACTIVE",

      });

      successToast (
        "Member added successfully.\n\nDefault Password: Expense@123"
      );

      navigate("/members");

    } catch (error) {

      console.error(error);

      errorToast (
        error.response?.data?.message ||
        "Failed to add member."
      );

    } finally {

      setSaving(false);

    }

  };

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Full Name */}

        <div>

          <label className="block font-medium mb-2">

            Full Name *

          </label>

          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter full name"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Email */}

        <div>

          <label className="block font-medium mb-2">

            Email *

          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Phone */}

        <div>

          <label className="block font-medium mb-2">

            Phone Number *

          </label>

          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Role */}

        <div>

          <label className="block font-medium mb-2">

            Role *

          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          >

            <option value="MEMBER">
              MEMBER
            </option>

            <option value="ADMIN">
              ADMIN
            </option>

          </select>

        </div>

        {/* Room */}

        <div className="md:col-span-2">

          <label className="block font-medium mb-2">

            Room Name *

          </label>

          <input
            type="text"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            placeholder="Enter room name"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

      </div>

      {/* Footer */}

      <div className="flex justify-end gap-4 mt-10">

        <button
          onClick={() => navigate("/members")}
          className="px-6 py-3 bg-gray-300 hover:bg-gray-400 rounded-lg"
        >

          Cancel

        </button>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-lg"
        >

          <FaUserPlus />

          {saving ? "Adding..." : "Add User"}

        </button>

      </div>

    </div>

  );

};

export default AddUserForm;