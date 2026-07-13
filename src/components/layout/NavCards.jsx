import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaMoneyBillWave,
  FaChartBar,
} from "react-icons/fa";

const menus = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: FaTachometerAlt,
  },
  {
    title: "Members",
    path: "/members",
    icon: FaUsers,
  },
  {
    title: "Expenses",
    path: "/expenses",
    icon: FaMoneyBillWave,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: FaChartBar,
  },
];

const NavCards = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {menus.map((menu) => {
        const Icon = menu.icon;

        return (
          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `rounded-xl shadow-md p-5 flex flex-col items-center transition
              ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-white hover:bg-blue-50"
              }`
            }
          >
            <Icon className="text-3xl mb-3" />

            <span className="font-semibold">
              {menu.title}
            </span>
          </NavLink>
        );
      })}
    </div>
  );
};

export default NavCards;