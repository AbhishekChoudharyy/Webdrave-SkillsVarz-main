import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";

const NavBar = () => {
  const { pathname } = useLocation();

  const navigations = [
    { name: "HOME", to: "/" },
    { name: "SERVICES", to: "/services" },
    { name: "WORKS", to: "/works" },
    { name: "CONTACT US", to: "/contact" },
  ];

  return (
    <nav className="fixed top-[5%] left-1/2 -translate-x-1/2 border border-[#2d2d2d] rounded-2xl py-4 flex shadow-[0_0_20px_10px_rgba(28,28,28,0.25)] backdrop-blur-sm z-50 max-sm:w-[98%]">
      <Link to="/" aria-label="WebDrave Home">
        <Logo className="px-6 border-r border-[#2d2d2d] max-sm:px-2 max-sm:pr-0 max-sm:pl-2" />
      </Link>
      <ul className="font-spacelight flex justify-center items-center space-x-16 mx-12 max-sm:mx-2 max-sm:space-x-4">
        {navigations.map(({ name, to }) => {
          const isActive = pathname === to;
          return (
            <li key={name}>
              <Link
                className={`text-xs max-sm:text-[10px] transition-colors ${
                  isActive ? "text-white" : "text-[#dbdbdb] hover:text-white"
                }`}
                to={to}
              >
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavBar;
