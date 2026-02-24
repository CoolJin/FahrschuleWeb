import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface text-on-surface py-12 border-t border-gray-300/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <a href="/" className="text-2xl font-bold uppercase tracking-wider mb-4 block">
              Fahrschule<span className="text-primary">.</span>
            </a>
            <p className="text-gray-200 max-w-sm">
              Deine moderne Fahrschule in Schwäbisch Gmünd. Gemeinsam sicher und entspannt zum Führerschein.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-4 text-primary">Links</h4>
            <ul className="space-y-2 text-gray-200">
              <li><a href="#prozess" className="hover:text-primary transition-colors">Der Weg</a></li>
              <li><a href="#team" className="hover:text-primary transition-colors">Team</a></li>
              <li><a href="#preise" className="hover:text-primary transition-colors">Preise</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-4 text-primary">Rechtliches</h4>
            <ul className="space-y-2 text-gray-200">
              <li><a href="#" className="hover:text-primary transition-colors">Impressum</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Datenschutz</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">AGB</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-300/10 text-gray-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Fahrschule. Alle Rechte vorbehalten.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors"><Instagram size={24} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Facebook size={24} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
