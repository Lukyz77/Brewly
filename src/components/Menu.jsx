const Menu = () => {
  const categories = [
    {
      title: "Káva",
      items: [
        { name: "Espresso", price: "49 Kč", desc: "Intenzivní a silné, připravené z naší směsi Brewly Espresso." },
        { name: "Cappuccino", price: "65 Kč", desc: "Dokonale vyvážené espresso s jemně našlehaným mlékem." },
        { name: "Flat White", price: "69 Kč", desc: "Silné dvojité espresso s hladkou mléčnou pěnou." },
        { name: "Latte", price: "69 Kč", desc: "Krémové a jemné, ideální pro pomalé dopoledne." },
        
      ],
    },
    {
    title: "Naše káva Brewly",
        items: [
            { name: "Brewly Peru", price: "79 Kč", desc: "Vyvážená směs s tóny čokolády a oříšků. Pražená s láskou v naší kavárně." },
            { name: "Brewly Ethiopia", price: "69 Kč", desc: "Ovocná chuť s nádechem citrusů. Perfektní pro filtrované přípravy." },
            { name: "Brewly Nicaragua", price: "89 Kč", desc: "Příjemná chuť s karamelovým zakončením. Baristy velmi oblíbená" },
        ],
    },
    {
      title: "Dezerty",
      items: [
        { name: "Domácí cheesecake", price: "75 Kč", desc: "Jemný a krémový s malinovým přelivem." },
        { name: "Čokoládový dort", price: "79 Kč", desc: "Intenzivní chuť pravé belgické čokolády." },
        { name: "Tiramisu", price: "85 Kč", desc: "Klasika s naší vlastní kávou Brewly." },
      ],
    },
    {
      title: "Snídaně",
      items: [
        { name: "Avokádový toast", price: "95 Kč", desc: "Domácí chléb, avokádo, cherry rajčata a vejce." },
        { name: "Granola s jogurtem", price: "85 Kč", desc: "Domácí granola, řecký jogurt a čerstvé ovoce." },
        { name: "Croissant", price: "45 Kč", desc: "Máslový croissant pečený každé ráno čerstvý." },
      ],
    },
  ];

  

  return (
    <section id="menu" className=" py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-amber-900 mb-4">
          Menu
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Ochutnej naše výběrové kávy, domácí dezerty a snídaně, které tě nastartují do nového dne.
        </p>
      </div>

      {/* Kategorické menu */}
      <div className="max-w-5xl mx-auto space-y-16">
        {categories.map((category) => (
          <div key={category.title}>
            <h3 className="text-2xl font-bold text-[#3A2A1A] mb-6 border-b border-amber-200 inline-block pb-1">
              {category.title}
            </h3>
            <ul className="space-y-6">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-3"
                >
                  <div className="text-left">
                    <h4 className="text-lg font-semibold text-amber-900">{item.name}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                  <span className="text-amber-800 font-medium mt-2 md:mt-0">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
