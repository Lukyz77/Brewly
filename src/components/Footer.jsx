import { Facebook, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#2B1E15] text-[#F6EFE7] py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        {/* Logo a popis */}
        <div>
          <h2 className="text-3xl font-bold mb-3 tracking-wide">Brewly</h2>
          <p className="text-amber-100 text-sm leading-relaxed">
            Káva s duší, atmosféra s vůní domova.  
            Navštiv nás a dopřej si chvíli klidu u šálku výběrové kávy.
          </p>
        </div>

        {/* Odkazy */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#D8A05E]">
            Odkazy
          </h3>
          <ul className="space-y-2">
            <li><a href="#menu" className="hover:text-white transition">Nabídka</a></li>
            <li><a href="#about" className="hover:text-white transition">O nás</a></li>
            <li><a href="#contact" className="hover:text-white transition">Kontakt</a></li>
            <li><a href="#order" className="hover:text-white transition">Objednat</a></li>
          </ul>
        </div>

        {/* Sociální sítě */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#D8A05E]">
            Sleduj nás
          </h3>
          <div className="flex justify-center md:justify-start gap-5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <Instagram size={24} />
            </a>
            <a
              href="mailto:info@brewly.cz"
              className="hover:text-white transition"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Spodní lišta */}
      <div className="border-t border-[#F7F3EF] mt-10 pt-6 text-center text-[#D8A05E] text-sm">
        © {new Date().getFullYear()} Brewly. Všechna práva vyhrazena.
      </div>
    </footer>
  );
};

export default Footer;
