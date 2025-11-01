import Ethiopia from '../assets/Ethiopia.png';
import Peru from '../assets/Peru.png';
import Nicaragua from '../assets/Nicaragua.png';

import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Offer = () => {
  const items = [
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

  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleOrder = (item) => {
    addToCart(item);
    navigate("/order");
  };

  return (
    <section id="offer" className="bg-[#F7F3EF] py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#3A2A1A] mb-4">
          Naše káva Brewly
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Objev výběrové kávy z celého světa, které pražíme s láskou a péčí.
        </p>
      </div>

      {/* Nabídka – Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-86 object-cover rounded-t-2xl"
            />
            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-bold text-[#3A2A1A]">{item.name}</h3>
              <p className="text-gray-700 text-sm">{item.description}</p>
              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-semibold text-amber-800">{item.price}</span>
                <button onClick={() => handleOrder(item)} className="bg-amber-800  text-white px-4 py-2 rounded-full text-sm hover:bg-amber-900 transition cursor-pointer">
                  Objednat
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Offer;
