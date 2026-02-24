import { FileText, Stethoscope, Car, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: <FileText size={40} className="text-primary" />,
      title: "1. Anmeldung & Beratung",
      desc: "Komm vorbei oder melde dich online an. Wir klären alle Fragen und helfen beim Führerscheinantrag."
    },
    {
      icon: <Stethoscope size={40} className="text-secondary" />,
      title: "2. Theorie & Erste Hilfe",
      desc: "Spannender Theorieunterricht und Erste-Hilfe-Kurs direkt bei uns oder unseren Partnern."
    },
    {
      icon: <Car size={40} className="text-primary" />,
      title: "3. Praxis",
      desc: "Ab ins Auto! In deinem Tempo lernst du das sichere Fahren im Stadtverkehr und auf Überlandfahrten."
    },
    {
      icon: <CheckCircle size={40} className="text-secondary" />,
      title: "4. Prüfung",
      desc: "Bestens vorbereitet gehst du in die theoretische und praktische Prüfung. Wir glauben an dich!"
    }
  ];

  return (
    <section id="prozess" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold uppercase text-primary mb-4">Der Weg zum<br/>Führerschein</h2>
            <p className="text-lg text-gray-200 max-w-xl">
              Keine Panik vor dem Papierkram. Wir zeigen dir Schritt für Schritt, wie du schnell und sicher an deinen Führerschein kommst.
            </p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 bg-surface border-2 border-secondary text-secondary px-6 py-3 rounded-sm uppercase font-bold hover:bg-secondary hover:text-on-secondary transition-colors shrink-0">
            <FileText size={20} />
            Checkliste Downloaden (PDF)
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-gray-300/30 z-0"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center bg-surface p-6 rounded-lg border border-gray-300/20 hover:border-primary/50 transition-colors">
              <div className="w-24 h-24 rounded-full bg-surface border-4 border-surface flex items-center justify-center mb-6 shadow-[0_0_0_2px_rgba(125,134,136,0.3)]">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold uppercase mb-3">{step.title}</h3>
              <p className="text-gray-200">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
