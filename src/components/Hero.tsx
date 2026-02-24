export default function Hero() {
  return (
    <header className="relative w-full h-[90vh] min-h-[600px] overflow-hidden rounded-b-3xl">
      <img 
        src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000" 
        alt="Fahrschule Auto" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-transparent to-surface/90"></div>
      
      <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 border-2 border-on-surface rounded-sm uppercase font-bold text-sm mb-6 bg-surface/50 backdrop-blur-sm">
              Deine Fahrschule in Schwäbisch Gmünd
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-none mb-6 text-primary">
              Gemeinsam sicher zum Führerschein
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl text-gray-100">
              Modern, stressfrei und mit viel Spaß. Wir begleiten dich von der ersten Theoriestunde bis zur erfolgreichen Prüfung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#kontakt" className="bg-primary text-on-primary px-8 py-4 rounded-sm uppercase font-bold text-center hover:bg-primary-variant transition-colors text-lg">
                Jetzt online anmelden
              </a>
              <a href="#kontakt" className="bg-transparent border-2 border-on-surface text-on-surface px-8 py-4 rounded-sm uppercase font-bold text-center hover:bg-on-surface hover:text-surface transition-colors text-lg">
                Kostenlos beraten lassen
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
