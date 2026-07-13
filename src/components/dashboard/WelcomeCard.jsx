import useAuth from "../../hooks/useAuth";

const WelcomeCard = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-6 mb-8 text-white">
      <h2 className="text-2xl font-bold">
        Welcome, {user?.name || "User"} 👋
      </h2>

      <p className="mt-2 text-blue-100">
        Manage your members, expenses and reports efficiently.
      </p>
    </div>
  );
};

export default WelcomeCard;