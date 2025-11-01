import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const ComingSoon = () => {
  return (
    <>
      <Navbar />
      <section className="min-h-screen flex flex-col items-center justify-center bg-[#F7F3EF] text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
          Děkujeme za výběr naší kávy ☕
        </h1>
        <p className="text-gray-700 max-w-xl mb-8">
          Na našem objednávkovém systému právě pracujeme.  
          Brzy si budeš moct objednat svou oblíbenou kávu Brewly i online!
        </p>
        <Link
          to="/"
          className="bg-amber-800 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition"
        >
          Zpět na hlavní stránku
        </Link>
      </section>
      <Footer />
    </>
  );
};

export default ComingSoon;
