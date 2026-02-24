export default function Contact() {
  return (
    <section id="kontakt" className="py-20 md:py-32 bg-primary text-on-primary rounded-t-3xl mt-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold uppercase mb-6">Startklar?</h2>
            <p className="text-xl mb-8 opacity-90">
              Melde dich jetzt an oder stell uns deine Fragen. Wir antworten blitzschnell – versprochen!
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-on-primary text-primary flex items-center justify-center font-bold text-xl shrink-0">1</div>
                <p className="text-lg font-medium">Formular ausfüllen</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-on-primary text-primary flex items-center justify-center font-bold text-xl shrink-0">2</div>
                <p className="text-lg font-medium">Wir melden uns mit Infos</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-on-primary text-primary flex items-center justify-center font-bold text-xl shrink-0">3</div>
                <p className="text-lg font-medium">Gemeinsam durchstarten!</p>
              </div>
            </div>
          </div>

          <div className="bg-surface text-on-surface p-8 rounded-xl shadow-2xl">
            <h3 className="text-2xl font-bold uppercase mb-6 text-primary">Kontaktformular</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1 uppercase">Name</label>
                <input type="text" className="w-full bg-transparent border border-gray-300/30 rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Dein Name" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1 uppercase">E-Mail</label>
                <input type="email" className="w-full bg-transparent border border-gray-300/30 rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="deine@email.de" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1 uppercase">Wunsch-Führerschein</label>
                <select className="w-full bg-surface border border-gray-300/30 rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none" required>
                  <option value="">Bitte wählen...</option>
                  <option value="B">Auto (Klasse B)</option>
                  <option value="B197">Auto Automatik (Klasse B197)</option>
                  <option value="A">Motorrad (Klasse A/A2/A1)</option>
                  <option value="BE">Anhänger (Klasse BE)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1 uppercase">Nachricht (Optional)</label>
                <textarea rows={3} className="w-full bg-transparent border border-gray-300/30 rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Deine Fragen..."></textarea>
              </div>
              <button type="submit" className="w-full bg-primary text-on-primary px-6 py-4 rounded-sm uppercase font-bold hover:bg-primary-variant transition-colors mt-4 text-lg">
                Absenden
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
