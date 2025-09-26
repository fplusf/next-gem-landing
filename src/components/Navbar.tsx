
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#181f2a]/50 backdrop-blur-md border-b border-white/10"
          : "bg-[#181f2a]/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <div className="text-white flex items-center gap-3 font-semibold text-xl">
              <img className='w-8 h-8' src="public/favicon.png" alt="logo" />
              <h1 className='text-white/90 font-bold text-2xl'>OPTIMAL</h1>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {/* {["Focus on what matters", "Prioritize your work", "Get things done"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium"
                  >
                    {item}
                  </a>
                )
              )} */}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {/* <button className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
              Sign In
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-black bg-white hover:bg-white/90 transition-colors duration-200">
              <Download className="w-4 h-4 mr-2" />
              Download
            </button> */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
