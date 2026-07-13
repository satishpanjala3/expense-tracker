import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaSave } from "react-icons/fa";
import {
  getUser,
  updateUser,
} from "../api/userApi";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../utils/toast";

const EditMember = () => {

  const navigate = useNavigate();
  const { id } = useParams();

const [member, setMember] = useState({
  fullName: "",
  email: "",
  phone: "",
  role: "MEMBER",
  status: "ACTIVE",
  roomName: "",
});

const [loading, setLoading] = useState(true);

const [saving, setSaving] = useState(false);
useEffect(() => {

  loadMember();

}, [id]);

const loadMember = async () => {

  try {

    const data = await getUser(id);

    setMember({

      fullName: data.name,

      email: data.email,

      phone: data.phone,

      role: data.role,

      status: data.status,

      roomName: data.roomName,

    });

  } catch (error) {

    console.error(error);

    errorToast ("Failed to load member.");

  } finally {

    setLoading(false);

  }

};

  const handleChange = (e) => {

    const { name, value } = e.target;

    setMember((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  if (
  !member.fullName.trim() ||
  !member.email.trim() ||
  !member.phone.trim()
) {
  warningToast ("Please fill all required fields.");
  return;
}

  const handleSave = async () => {

  try {

    setSaving(true);

    await updateUser(id, {

  name: member.fullName,
  email: member.email,
  phone: member.phone,
  role: member.role,
  status: member.status,
  roomName: member.roomName,

});

    successToast ("Member updated successfully.");

    navigate("/admin/users");

  } catch (error) {

    console.error(error);

    errorToast (
      error.response?.data?.message ||
      "Failed to update member."
    );

  } finally {

    setSaving(false);

  }

};
if (loading) {

  return (

    <div className="text-center py-10">

      Loading Member...

    </div>

  );

}

  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-slate-800">
          Edit Member
        </h1>

        <p className="text-gray-500 mt-2">
          Update member information.
        </p>

      </div>

      <div className="bg-white rounded-xl shadow-md p-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Name */}

          <div>

            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={member.fullName}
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
              name="email"
              value={member.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

          </div>

          {/* Phone */}

          <div>

            <label className="block mb-2 font-medium">
              Phone
            </label>

            <input
              type="text"
              name="phone"
              value={member.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

          </div>

          {/* Role */}

          <div>

            <label className="block mb-2 font-medium">
              Role
            </label>

            <select
              name="role"
              value={member.role}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="MEMBER">MEMBER</option>
              <option value="ADMIN">ADMIN</option>
            </select>

          </div>

          {/* Status */}

          <div>

            <label className="block mb-2 font-medium">
              Status
            </label>

            <select
              name="status"
              value={member.status}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>

          </div>

          {/* Room */}

          <div>

            <label className="block mb-2 font-medium">
              Room Name
            </label>

            <input
              type="text"
              value={member.roomName}
              readOnly
              className="w-full border rounded-lg p-3 bg-slate-100"
            />

          </div>

        </div>

        <div className="flex justify-end gap-4 mt-10">

          <button
            onClick={() => navigate("/admin/users")}
            className="px-6 py-3 bg-gray-300 hover:bg-gray-400 rounded-lg"
          >
            Cancel
          </button>

          <button
  onClick={handleSave}
  disabled={saving}
  className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-3 rounded-lg flex items-center gap-2"
>
            <FaSave />
            {saving ? "Saving..." : "Save Changes"}
          </button>

        </div>

      </div>

    </div>

  );

};

export default EditMember;