const DashboardHeader = () => {
  return (
    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>
    </div>
  );
};

export default DashboardHeader;