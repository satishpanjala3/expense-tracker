const DashboardCard = ({
  title,
  value,
  subtitle,
  subValue,
  icon: Icon,
  bgColor,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`${bgColor} text-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl hover:scale-105 transition duration-300`}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-medium">
            {title}
          </h3>

          <h2 className="text-3xl font-bold mt-4">
            {value}
          </h2>

          {subtitle && (
            <>
              <p className="text-sm mt-5 opacity-90">
                {subtitle}
              </p>

              <p className="font-semibold mt-1">
                {subValue}
              </p>
            </>
          )}
        </div>

        <Icon size={42} />
      </div>
    </div>
  );
};

export default DashboardCard;