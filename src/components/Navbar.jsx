import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Domů", href: "#home" },
    { name: "O nás", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Naše káva", href: "#offer" },
    { name: "Kontakt", href: "#contact" },
  ];

  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setOpen(false);

    // Pokud už jsme na hlavní stránce → jen scroll
    if (location.pathname === "/") {
      const section = document.querySelector(targetId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Jinak přejdi na hlavní stránku a scrollni po načtení
      navigate("/");
      setTimeout(() => {
        const section = document.querySelector(targetId);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-[#3A2A1A] tracking-wide">
          Brewly
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-gray-700 hover:text-amber-800 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA button */}
        <a
          href="#offer"
          className="hidden md:inline-block bg-amber-800  text-white px-5 py-2 rounded-full hover:bg-amber-900 transition"
        >
          Objednat
        </a>

        {/* Mobile menu icon */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 hover:text-amber-800 transition"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 flex flex-col items-center gap-4 py-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-amber-800 transition"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#offer"
            className="bg-amber-800 text-white px-5 py-2 rounded-full hover:bg-amber-700 transition"
            onClick={() => setOpen(false)}
          >
            Objednat
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
