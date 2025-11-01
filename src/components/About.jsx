import AboutImg from '../assets/About.png'; // nahraď podle své cesty k obrázku

const About = () => {
  return (
    <section id="about" className="bg-[#F7F3EF] py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Obrázek */}
        <div className="flex-1 flex justify-center">
          <img
            src={AboutImg}
            alt="O nás - Brewly"
            className="w-[90%] md:w-[80%] max-w-md rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Textová část */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#3A2A1A]">
            O nás
          </h2>
          <p className="text-gray-700 leading-relaxed">
            V Brewly věříme, že káva není jen nápoj — je to zážitek. Každé zrnko
            pečlivě vybíráme z těch nejlepších plantáží světa a pražíme s
            důrazem na kvalitu i chuť.  
            <br /><br />
            Naším cílem je vytvořit místo, kam se budeš rád vracet — ať už pro
            ranní espresso, odpolední dezert nebo jen pro chvilku klidu.
          </p>

          <a
            href="#contact"
            className="inline-block bg-amber-800  text-white px-6 py-3 rounded-full font-medium hover:bg-amber-900 transition"
          >
            Kontaktuj nás
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
