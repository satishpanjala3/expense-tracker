const StatCard = ({ title, value, icon: Icon, bgColor }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 flex justify-between items-center">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>

        <h2 className="text-3xl font-bold mt-2">
          {value}
        </h2>
      </div>

      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl ${bgColor}`}
      >
        <Icon />
      </div>
    </div>
  );
};

export default StatCard;