import MemberTable from "../components/members/MemberTable";
import { useNavigate } from "react-router-dom";

const Members = () => {
  const navigate = useNavigate();

  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-slate-800 cursor-pointer" onClick={() => navigate("/dashboard")}>

          Members

        </h1>

        <p className="text-gray-500 mt-2">

          View and manage all members in your expense tracker.

        </p>

      </div>

      <MemberTable />

    </div>

  );

};

export default Members;