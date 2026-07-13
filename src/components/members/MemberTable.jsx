import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaUserShield,
  FaUser,
} from "react-icons/fa";
import {
  getUsers,
  deleteUser,
} from "../../api/userApi";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../../utils/toast";

import useAuth from "../../hooks/useAuth";
import DeleteMemberModal from "./DeleteMemberModal";
import MemberDetailsModal from "./MemberDetailsModal";

const MemberTable = () => {

  const navigate = useNavigate();

  const { user } = useAuth();

  const isAdmin = user?.role === "ADMIN";

  const [search, setSearch] = useState("");

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);

  const [detailsOpen, setDetailsOpen] = useState(false);

  const [members, setMembers] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

  loadMembers();

}, []);

const loadMembers = async () => {

  try {

    const data = await getUsers();

    const formattedMembers = data.map(member => ({

  id: member.id,

  fullName: member.name,

  email: member.email,

  phone: member.phone,

  role: member.role,

  status: member.status,

  roomName: member.roomName,

}));

    setMembers(formattedMembers);

  } catch (error) {

    console.error(error);

    errorToast ("Failed to load members.");

  } finally {

    setLoading(false);

  }

};

  const filteredMembers = useMemo(() => {

    return members.filter((member) =>

      member.fullName.toLowerCase().includes(search.toLowerCase()) ||

      member.email.toLowerCase().includes(search.toLowerCase()) ||

      (member.phone || "").includes(search)

    );

  }, [members, search]);

  const openDetails = (member) => {

  setSelectedMember(member);

  setDetailsOpen(true);

};

  const toggleRole = (id) => {

    setMembers((prev) =>
      prev.map((member) =>
        member.id === id
          ? {
              ...member,
              role:
                member.role === "ADMIN"
                  ? "MEMBER"
                  : "ADMIN",
            }
          : member
      )
    );

  };

  const openDeleteModal = (member) => {

    setSelectedMember(member);

    setDeleteOpen(true);

  };

const confirmDelete = async () => {

  try {

    await deleteUser(selectedMember.id);

    await loadMembers();

    successToast ("Member deleted successfully.");

  } catch (error) {

    console.error(error);

    errorToast ("Failed to delete member.");

  }

  setDeleteOpen(false);

  setSelectedMember(null);

};

if (loading) {

  return (

    <div className="text-center py-10">

      Loading Members...

    </div>

  );

}

  return (

    <>

      <div className="space-y-6">

        {/* Search */}

        <div className="flex flex-col md:flex-row justify-between gap-4">

          <div className="relative w-full md:w-96">

            <FaSearch
              className="absolute left-3 top-4 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search members..."
              className="w-full border rounded-lg pl-10 pr-4 py-3"
            />

          </div>

          {isAdmin && (

            <button
              onClick={() => navigate("/admin/add-user")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
            >

              + Add Member

            </button>

          )}
        </div>

        {/* Table */}

        <div className="bg-white rounded-xl shadow-md overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">
                  Name
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Phone
                </th>

                <th className="p-4 text-center">
                  Role
                </th>

                <th className="p-4 text-center">
                  Status
                </th>

                {isAdmin && (

                  <th className="p-4 text-center">
                    Actions
                  </th>

                )}

              </tr>

            </thead>

            <tbody>

              {filteredMembers.length === 0 ? (

                <tr>

                  <td
                    colSpan={isAdmin ? 6 : 5}
                    className="text-center py-10 text-gray-500"
                  >

                    No members found.

                  </td>

                </tr>

              ) : (

                filteredMembers.map((member) => (

                  <tr
                    key={member.id}
                    className="border-t hover:bg-slate-50"
                  >

                    <td className="p-4 font-medium">

                      {member.fullName}

                    </td>

                    <td className="p-4">

                      {member.email}

                    </td>

                    <td className="p-4">

                      {member.phone}

                    </td>

                    <td className="p-4 text-center">

                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          member.role === "ADMIN"
                            ? "bg-purple-600"
                            : "bg-blue-600"
                        }`}
                      >

                        {member.role}

                      </span>

                    </td>

                    <td className="p-4 text-center">

                      <span className="px-3 py-1 rounded-full bg-green-600 text-white text-sm">

                        {member.status}

                      </span>

                    </td>

                    {isAdmin && (

                      <td className="p-4">

                        <div className="flex justify-center gap-2 flex-wrap">

                          <button
  onClick={() => openDetails(member)}
  className="bg-sky-600 hover:bg-sky-700 text-white p-2 rounded"
  title="View Member"
>
  <FaEye />
</button>

                          <button
  onClick={() => navigate(`/members/edit/${member.id}`)}
  className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded"
  title="Edit Member"
>
  <FaEdit />
</button>

                          <button
                            onClick={() => openDeleteModal(member)}
                            className="bg-red-600 hover:bg-red-700 text-white p-2 rounded"
                            title="Delete Member"
                          >

                            <FaTrash />

                          </button>

                          <button
                            onClick={() => toggleRole(member.id)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 rounded flex items-center gap-2"
                          >

                            {member.role === "ADMIN"
                              ? <FaUser />
                              : <FaUserShield />
                            }

                            {member.role === "ADMIN"
                              ? "Remove Admin"
                              : "Make Admin"
                            }

                          </button>

                        </div>

                      </td>

                    )}

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      <DeleteMemberModal
        open={deleteOpen}
        member={selectedMember}
        onClose={() => {
          setDeleteOpen(false);
          setSelectedMember(null);
        }}
        onConfirm={confirmDelete}
      />

      <MemberDetailsModal
  open={detailsOpen}
  member={selectedMember}
  isAdmin={isAdmin}
  onClose={() => {
    setDetailsOpen(false);
    setSelectedMember(null);
  }}
  onEdit={() => {
    setDetailsOpen(false);
    navigate(`/members/edit/${selectedMember.id}`);
  }}
/>

    </>

  );

};

export default MemberTable;