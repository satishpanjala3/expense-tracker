const SummaryCard = ({
  title,
  value,
  subTitle,
  subValue,
  icon: Icon,
  color,
  valueColor = "text-white",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`${color} rounded-xl shadow-lg p-6 text-white cursor-pointer hover:shadow-xl hover:scale-105 transition duration-300`}
    >
      <div className="flex justify-between items-start">

        <div className="flex-1">

          <h3 className="text-lg font-semibold">
            {title}
          </h3>

          <h2 className={`text-3xl font-bold mt-4 ${valueColor}`}>
            {value}
          </h2>

          <p className="text-sm mt-5 opacity-90">
            {subTitle}
          </p>

          <p className="font-semibold mt-1">
            {subValue}
          </p>

        </div>

        {Icon && <Icon size={42} />}

      </div>
    </div>
  );
};

export default SummaryCard;