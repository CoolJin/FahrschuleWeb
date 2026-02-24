import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="preise" className="py-20 md:py-32 bg-surface border-t border-gray-300/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold uppercase text-primary mb-4">Leistungen & Preise</h2>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Transparenz ist uns wichtig. Keine versteckten Kosten, faire Preise und individuelle Ausbildung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Class B */}
          <div className="bg-surface border border-gray-300/20 rounded-xl p-8 flex flex-col hover:border-primary transition-colors">
            <h3 className="text-3xl font-bold uppercase mb-2 text-primary">Auto (B/B197)</h3>
            <p className="text-gray-200 mb-6 flex-1">Der Klassiker. Wahlweise als reiner Schalter oder entspannt als B197 (Automatik + Schalter).</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Grundbetrag: 350 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Übungsfahrt (45 Min): 55 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Sonderfahrt (45 Min): 65 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Vorstellung Theorie: 50 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Vorstellung Praxis: 150 €</li>
            </ul>
            <a href="#kontakt" className="w-full block text-center bg-transparent border-2 border-primary text-primary px-6 py-3 rounded-sm uppercase font-bold hover:bg-primary hover:text-on-primary transition-colors">
              Anfragen
            </a>
          </div>

          {/* Class A */}
          <div className="bg-surface border border-gray-300/20 rounded-xl p-8 flex flex-col hover:border-secondary transition-colors relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-secondary text-on-secondary text-xs font-bold px-2 py-1 uppercase rounded-sm">Beliebt</div>
            <h3 className="text-3xl font-bold uppercase mb-2 text-secondary">Motorrad (A/A2)</h3>
            <p className="text-gray-200 mb-6 flex-1">Freiheit auf zwei Rädern. Vom Leichtkraftrad bis zur offenen Klasse.</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Grundbetrag: 300 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Übungsfahrt (45 Min): 60 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Sonderfahrt (45 Min): 70 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Vorstellung Theorie: 50 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Vorstellung Praxis: 160 €</li>
            </ul>
            <a href="#kontakt" className="w-full block text-center bg-secondary text-on-secondary px-6 py-3 rounded-sm uppercase font-bold hover:bg-opacity-90 transition-colors">
              Anfragen
            </a>
          </div>

          {/* Class BE */}
          <div className="bg-surface border border-gray-300/20 rounded-xl p-8 flex flex-col hover:border-primary transition-colors">
            <h3 className="text-3xl font-bold uppercase mb-2 text-primary">Anhänger (BE)</h3>
            <p className="text-gray-200 mb-6 flex-1">Für Wohnwagen, Pferdeanhänger oder schwere Lasten.</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Grundbetrag: 150 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Übungsfahrt (45 Min): 65 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Sonderfahrt (45 Min): 75 €</li>
              <li className="flex items-center gap-3"><Check className="text-secondary" size={20}/> Vorstellung Praxis: 160 €</li>
            </ul>
            <a href="#kontakt" className="w-full block text-center bg-transparent border-2 border-primary text-primary px-6 py-3 rounded-sm uppercase font-bold hover:bg-primary hover:text-on-primary transition-colors mt-auto">
              Anfragen
            </a>
          </div>
        </div>

        <div className="bg-gray-300/5 rounded-xl p-8 border border-gray-300/10">
          <h4 className="text-2xl font-bold uppercase mb-4 text-primary">Sonderleistungen</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h5 className="font-bold text-lg mb-2">B197 (Automatik)</h5>
              <p className="text-gray-200 text-sm">Lerne entspannt auf Automatik und fahre später trotzdem Schalter. Ohne Einschränkung im Führerschein!</p>
            </div>
            <div>
              <h5 className="font-bold text-lg mb-2">Intensivkurse</h5>
              <p className="text-gray-200 text-sm">Führerschein in 14 Tagen? Mit unseren Ferien- und Intensivkursen kein Problem. Frühzeitig anmelden!</p>
            </div>
            <div>
              <h5 className="font-bold text-lg mb-2">Prüfungsangst?</h5>
              <p className="text-gray-200 text-sm">Wir haben speziell geschulte Fahrlehrer, die dir mit viel Geduld und Empathie die Angst nehmen.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
