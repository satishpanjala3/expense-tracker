import AddUserForm from "../components/admin/AddUserForm";

const AddUser = () => {

  return (

    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-slate-800">

        Add New User

      </h1>

      <p className="text-gray-500">

        Create a new member or administrator for your expense tracker.

      </p>

      <AddUserForm />

    </div>

  );

};

export default AddUser;