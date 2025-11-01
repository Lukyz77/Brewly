const Contact = () => {
  return (
    <section id="contact" className=" py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold [#3A2A1A] mb-4">
          Kontaktujte nás
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Zastavte se na skvělou kávu, napište nám nebo nám zavolejte — rádi vás uvidíme.
        </p>
      </div>

      {/* Obsah */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Informace */}
        <div className="text-center md:text-left space-y-6">
          <h3 className="text-2xl font-bold [#3A2A1A]">Brewly Café</h3>
          <p className="text-gray-700">
            ☕ Náměstí 12, Praha 1<br />
            📞 +420 777 123 456<br />
            ✉️ info@brewly.cz
          </p>

          <div>
            <h4 className="font-semibold text-[#3A2A1A] mb-2">Otevírací doba</h4>
            <ul className="text-gray-700">
              <li>Pondělí – Pátek: 8:00 – 19:00</li>
              <li>Sobota: 9:00 – 18:00</li>
              <li>Neděle: Zavřeno</li>
            </ul>
          </div>

          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 bg-amber-800 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-700 transition"
          >
            Zobrazit na mapě
          </a>
        </div>

        {/* Formulář */}
        <form className="bg-[#F7F3EF] shadow-md rounded-2xl p-8 space-y-5">
          <div className="flex flex-col text-left">
            <label className="font-medium text-[#3A2A1A] mb-1">Jméno</label>
            <input
              type="text"
              placeholder="Vaše jméno"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-700"
              required
            />
          </div>

          <div className="flex flex-col text-left">
            <label className="font-medium text-[#3A2A1A] mb-1">E-mail</label>
            <input
              type="email"
              placeholder="Váš e-mail"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-700"
              required
            />
          </div>

          <div className="flex flex-col text-left">
            <label className="font-medium text-[#3A2A1A] mb-1">Zpráva</label>
            <textarea
              placeholder="Vaše zpráva..."
              rows="4"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-700"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-800 text-white py-3 rounded-full font-medium hover:bg-amber-700 transition"
          >
            Odeslat zprávu
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
