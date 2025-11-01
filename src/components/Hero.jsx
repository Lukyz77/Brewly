import Brewly from '../assets/Brewly.png';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 pt-28 pb-12">
      {/* Textová část */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-[#3A2A1A] leading-tight">
          Vítej v <span className="text-amber-700">Brewly</span> —
          <br /> místo, kde káva ožívá
        </h1>
        <p className="text-gray-700 max-w-lg mx-auto md:mx-0">
          Dopřej si výběrovou kávu, domácí dezerty a atmosféru, která tě pohltí.
          Každý šálek u nás má svůj příběh.
        </p>

        <div className="flex justify-center md:justify-start gap-4">
          <a
            href="#menu"
            className="bg-amber-800  text-white px-6 py-3 rounded-full font-medium hover:bg-amber-900 transition"
          >
            Objev nabídku
          </a>
          <a
            href="#about"
            className="border border-amber-800 text-amber-800 px-6 py-3 rounded-full font-medium hover:bg-[#F7F3EF] transition"
          >
            O nás
          </a>
        </div>
      </div>

      {/* Obrázek */}
      <div className="flex-1 mt-12 md:mt-0 flex justify-center">
        <img
          src={Brewly}
          alt="Brewly coffee"
          className="w-[100%] md:w-[110%] lg:w-[140%] max-w-lg lg:max-w-5xl lg:max-h-5xl lg:ml-20 rounded-2xl"
        />
      </div>
    </section>
  );
};

export default Hero;
