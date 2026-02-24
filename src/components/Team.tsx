export default function Team() {
  const team = [
    {
      name: "Markus",
      role: "Inhaber & Fahrlehrer",
      hobbies: "Motorradfahren, Grillen",
      car: "VW Golf 8 R-Line",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Sarah",
      role: "Fahrlehrerin",
      hobbies: "Reisen, Fotografie",
      car: "Audi A3 Automatik",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Tom",
      role: "Fahrlehrer (Motorrad Spezialist)",
      hobbies: "Schrauben, Klettern",
      car: "Seat Leon & Kawasaki Z900",
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Lisa",
      role: "Bürofee",
      hobbies: "Lesen, Hunde",
      car: "Fiat 500",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="team" className="py-20 bg-primary text-on-primary rounded-3xl my-8 mx-2 md:mx-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        <h2 className="text-4xl md:text-6xl font-bold uppercase mb-4">Unser Team</h2>
        <p className="text-lg max-w-2xl opacity-80">
          Professionell, geduldig und immer für einen Spaß zu haben. Lerne die Menschen kennen, die dich zum Führerschein begleiten.
        </p>
      </div>

      <div className="hide-scrollbar overflow-x-auto pb-8 px-4 md:px-8">
        <div className="flex gap-6 w-max">
          {team.map((member, idx) => (
            <div key={idx} className="w-[300px] md:w-[400px] group relative overflow-hidden rounded-xl bg-surface text-on-surface aspect-[3/4]">
              <img src={member.img} alt={member.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-3xl font-bold uppercase text-primary mb-1">{member.name}</h3>
                <p className="text-lg font-medium mb-4">{member.role}</p>
                
                <div className="space-y-2 text-sm text-gray-200">
                  <p><strong className="text-on-surface">Hobbys:</strong> {member.hobbies}</p>
                  <p><strong className="text-on-surface">Lieblingsauto:</strong> {member.car}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
