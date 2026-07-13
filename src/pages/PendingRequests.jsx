import PendingRequestTable from "../components/admin/PendingRequestTable";

const UserRequests = () => {

  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-slate-800">

          Expense Approval

        </h1>

        <p className="text-gray-500 mt-2">

          Review pending expenses submitted by members and approve or reject them.

        </p>

      </div>

      <PendingRequestTable />

    </div>

  );

};

export default UserRequests;