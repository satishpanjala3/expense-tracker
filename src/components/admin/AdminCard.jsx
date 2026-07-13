const AdminCard = ({
  title,
  value,
  icon: Icon,
  color,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`${color} rounded-xl p-6 text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl`}
    >
      <div className="flex justify-between items-start">

        <div>

          <h3 className="text-lg font-semibold opacity-90">
            {title}
          </h3>

          <p className="text-4xl font-bold mt-5">
            {value}
          </p>

        </div>

        <div className="bg-white/20 p-4 rounded-full">

          <Icon size={28} />

        </div>

      </div>

    </div>
  );
};

export default AdminCard;