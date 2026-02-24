export default function Fleet() {
  const vehicles = [
    {
      name: "VW Golf 8 R-Line",
      type: "Schaltwagen (Klasse B)",
      img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=1000"
    },
    {
      name: "Audi A3 Sportback",
      type: "Automatik (Klasse B197)",
      img: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1000"
    },
    {
      name: "Kawasaki Z900",
      type: "Motorrad (Klasse A)",
      img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=1000"
    },
    {
      name: "KTM Z125",
      type: "Leichtkraftrad (Klasse A1)",
      img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=1000"
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        <h2 className="text-4xl md:text-6xl font-bold uppercase text-secondary mb-4">Unser Fuhrpark</h2>
        <p className="text-lg text-gray-200 max-w-2xl">
          Lerne auf modernen, sicheren und top-ausgestatteten Fahrzeugen. Egal ob Schalter, Automatik oder Zweirad.
        </p>
      </div>

      <div className="hide-scrollbar overflow-x-auto pb-8 px-4 md:px-8">
        <div className="flex gap-6 w-max">
          {vehicles.map((vehicle, idx) => (
            <div key={idx} className="w-[280px] md:w-[350px] group relative overflow-hidden rounded-xl bg-surface border border-gray-300/20 aspect-[4/3]">
              <img src={vehicle.img} alt={vehicle.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent"></div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="inline-block px-2 py-1 bg-secondary/20 text-secondary text-xs font-bold uppercase rounded-sm w-fit mb-2 backdrop-blur-sm">
                  {vehicle.type}
                </span>
                <h3 className="text-2xl font-bold uppercase text-on-surface">{vehicle.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
