import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // hamburger & close icons
import Theme from "./Theme";

export default function Header() {
 
  const [menuOpen, setMenuOpen] = useState(false);


  const navRefs = useRef([]);
  const [underline, setUnderline] = useState({ width: 0, left: 0 });

  // Move underline to hovered nav
  const moveUnderline = (index) => {
    const el = navRefs.current[index];
    if (el) setUnderline({ width: el.offsetWidth, left: el.offsetLeft });
  };

  // Reset underline to active nav
  const resetUnderline = () => {
    const paths = ["/", "/about", "/services", "/contact"];
    const activeIndex = paths.findIndex(p => p === window.location.pathname) || 0;
    const el = navRefs.current[activeIndex];
    if (el) setUnderline({ width: el.offsetWidth, left: el.offsetLeft });
  };

  // On first render, position underline under active nav
  useEffect(() => {
    resetUnderline();
  }, []);


 const mobileNavRefs = useRef([]);
const [mobileUnderline, setMobileUnderline] = useState({ width: 0 });
const [mobileUnderlineIndex, setMobileUnderlineIndex] = useState(0);

const moveMobileUnderline = (index) => {
  const el = mobileNavRefs.current[index];
  if (el) {
    setMobileUnderline({ width: el.offsetWidth });
    setMobileUnderlineIndex(index);
  }
};

const resetMobileUnderline = () => {
  const paths = ["/", "/about", "/services", "/contact"];
  const activeIndex = paths.findIndex(p => p === window.location.pathname) || 0;
  const el = mobileNavRefs.current[activeIndex];
  if (el) {
    setMobileUnderline({ width: el.offsetWidth });
    setMobileUnderlineIndex(activeIndex);
  }
};

useEffect(() => {
  resetMobileUnderline();
}, []);



  return (
    <>
      <nav
        className={`fixed bg-black/20 backdrop-blur-lg top-0 left-0 w-full h-20 flex justify-between items-center z-30 transition-colors duration-300 px-5`}
      >
        {/* Left side logo */}
        <div className="flex items-center gap-2">
          <div className="logo w-12 bg-white h-12 overflow-hidden rounded-full">
            <img
              className="w-full h-full object-cover"
              src="images/logo.png"
              alt="Logo"
            />
          </div>
          <span className="text-white font-semibold font-mono hidden sm:block">
            Since 2015
          </span>
        </div>

      
        {/* Desktop Nav */}
        <div className="hidden md:block relative">
          <ul className="flex font-mono font-semibold text-[#ffeded] gap-6 items-center relative">
            {["/", "/about", "/services", "/contact"].map((path, index) => (
              <li
                key={path}
                className="relative"
                ref={(el) => navRefs.current[index] = el}
                onMouseEnter={() => moveUnderline(index)}
                onMouseLeave={resetUnderline}
              >
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `px-1 transition-colors ${isActive ? "text-white" : "text-[#ffeded]"}`
                  }
                >
                  {path === "/" ? "Home" : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                </NavLink>
              </li>
            ))}

            {/* Moving Underline */}
            <span
              className="absolute bottom-0 h-0.5 bg-pink-500 transition-all duration-300"
              style={{ width: underline.width, left: underline.left }}
            ></span>
          </ul>
        </div>


        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

    
{/* Mobile Dropdown Menu */}
<div
  className={`fixed top-20 left-0 w-full bg-black/90 backdrop-blur-md md:hidden z-20 overflow-hidden transition-all duration-500 ${
    menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
  }`}
>
  <ul className="flex flex-col items-center font-mono font-semibold text-[#ffeded] gap-6 py-6 relative">
    {["/", "/about", "/services", "/contact"].map((path, index) => (
      <li
        key={path}
        className="relative"
        ref={(el) => mobileNavRefs.current[index] = el}
        onMouseEnter={() => moveMobileUnderline(index)}
        onMouseLeave={resetMobileUnderline}
        onClick={() => setMenuOpen(false)}
      >
        <NavLink
          to={path}
          className={({ isActive }) =>
            `transition-colors ${isActive ? "text-white" : "text-[#ffeded]"}`
          }
        >
          {path === "/" ? "Home" : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
        </NavLink>

        {/* Mobile underline */}
        <span
          className="absolute bottom-0 left-0 h-0.5 bg-pink-500 transition-all duration-300"
          style={{
            width: mobileUnderlineIndex === index ? mobileUnderline.width : 0,
          }}
        ></span>
      </li>
    ))}
  </ul>
</div>


    </>
  );
}
