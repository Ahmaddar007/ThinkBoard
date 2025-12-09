import { Link } from "react-router";
import { PlusIcon } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const Navbar = () => {
  useGSAP(() => {
    gsap.from("#nav-heading", {
      y: -40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    });

    gsap.from("#nav-btn", {
      y: -40,
      opacity: 0,
      delay: 0.2,
      duration: 0.9,
      ease: "power3.out",
    });
  }, []);

  return (
    <header className="backdrop-blur bg-gray-900/50 border-b border-gray-700/40 shadow-sm sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <h1
            id="nav-heading"
            className="
              text-3xl 
              font-extrabold 
              tracking-tight 
              bg-gradient-to-r from-green-400 to-green-600 
              bg-clip-text 
              text-transparent
            "
          >
            ThinkBoard
          </h1>

          {/* Add Button */}
          <Link to={"/create"} id="nav-btn">
            <button
              className="
                flex items-center gap-2
                bg-green-700/80 
                hover:bg-green-600 
                text-white 
                font-medium
                py-2.5 
                px-4 
                rounded-xl 
                shadow-md 
                hover:shadow-lg 
                transition-all 
                duration-300
                backdrop-blur-sm
              "
            >
              <PlusIcon className="h-5 w-5" />
              Add Note
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
