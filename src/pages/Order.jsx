import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Ethiopia from '../assets/Ethiopia.png';
import Nicaragua from '../assets/Nicaragua.png';
import Peru from '../assets/Peru.png';

const Order = () => {
    const { cart, removeFromCart, clearCart, increaseQty, decreaseQty, addToCart } = useCart();

  const total = cart.reduce(
  (acc, item) => acc + Number(item.priceTag) * (item.qty || 1),
  0
);

const coffees = [
    {
      id: 1,
      name: 'Ethiopia',
      description: 'Výběrová káva s ovocnými tóny a jemnou kyselostí. Ideální pro milovníky lehčí chuti.',
      img: Ethiopia,
      price: '229 Kč / 250g',
      priceTag: 229
    },
    {
      id: 2,
      name: 'Peru',
      description: 'Vyvážená chuť s nádechem čokolády a ořechů. Perfektní pro každodenní šálek.',
      img: Peru,
      price: '239 Kč / 250g',
      priceTag: 239
    },
    {
      id: 3,
      name: 'Nicaragua',
      description: 'Plná chuť s jemným karamelovým zakončením. Oblíbená volba našich baristů.',
      img: Nicaragua,
      price: '249 Kč / 250g',
      priceTag: 249
    },
  ];


  const handleOrder = (item) => {
    addToCart(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <section className="bg-[#F7F3EF] min-h-screen px-6 py-20">
        <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-amber-900 mb-8 text-center">
            Tvůj košík ☕
          </h1>

          {cart.length === 0 ? (
            <p className="text-center text-gray-700">
              Zatím nemáš nic v košíku.
            </p>
          ) : (
            <>
              <ul className="space-y-4">
                {cart.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col md:flex-row justify-between items-center border-b pb-3"
                  >
                    <div className="text-center md:text-left">
                      <h3 className="font-semibold text-amber-900">{item.name}</h3>
                      <p className="text-gray-600 text-sm">
                        {item.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 mt-3 md:mt-0">
                      <button
                        onClick={() => decreaseQty(item.name)}
                        className="px-3 py-1 border rounded-full hover:bg-gray-100"
                      >
                        –
                      </button>
                      <span className="font-medium text-amber-900 w-6 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => increaseQty(item.name)}
                        className="px-3 py-1 border rounded-full hover:bg-gray-100"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.name)}
                        className="ml-4 text-red-500 hover:text-red-700 text-sm"
                      >
                        Odebrat
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex justify-between items-center border-t pt-4">
                <p className="text-lg font-semibold text-amber-900">
                  Celkem: <br/> {total.toLocaleString("cs-CZ")} Kč
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                  <button
                    onClick={clearCart}
                    className="border border-gray-400 text-gray-600 px-4 py-2 rounded-full hover:bg-gray-100 transition"
                  >
                    Vymazat
                  </button>
                  <Link to="/coming-soon" className="bg-amber-800 text-white px-6 py-2 rounded-full hover:bg-amber-700 transition">
                    Pokračovat k objednávce
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Možnost přidat jiné kávy */}
        <div className="max-w-5xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-amber-900 mb-6 text-center">
            Přidej další kávu ☕
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {coffees.map((coffee) => (
          <div
            key={coffee.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <img
              src={coffee.img}
              alt={coffee.name}
              className="w-full h-86 object-cover rounded-t-2xl"
            />
            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-bold text-[#3A2A1A]">{coffee.name}</h3>
              <p className="text-gray-700 text-sm">{coffee.description}</p>
              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-semibold text-amber-800">{coffee.price}</span>
                <button onClick={() => handleOrder(coffee)} className="bg-amber-800  text-white px-4 py-2 rounded-full text-sm hover:bg-amber-900 transition cursor-pointer">
                  Objednat
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Order;
