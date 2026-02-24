import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/" className="text-2xl font-bold uppercase tracking-wider text-on-surface">
          Fahrschule<span className="text-primary">.</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#prozess" className="text-on-surface uppercase font-medium hover:text-primary transition-colors">Der Weg</a>
          <a href="#team" className="text-on-surface uppercase font-medium hover:text-primary transition-colors">Team</a>
          <a href="#preise" className="text-on-surface uppercase font-medium hover:text-primary transition-colors">Preise</a>
          <a href="#kontakt" className="bg-primary text-on-primary px-6 py-3 rounded-sm uppercase font-bold hover:bg-primary-variant transition-colors">
            Anmelden
          </a>
        </div>

        <button className="md:hidden text-on-surface" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-surface p-4 flex flex-col gap-4 border-b border-gray-300/20 md:hidden">
          <a href="#prozess" onClick={() => setIsOpen(false)} className="text-on-surface uppercase font-medium">Der Weg</a>
          <a href="#team" onClick={() => setIsOpen(false)} className="text-on-surface uppercase font-medium">Team</a>
          <a href="#preise" onClick={() => setIsOpen(false)} className="text-on-surface uppercase font-medium">Preise</a>
          <a href="#kontakt" onClick={() => setIsOpen(false)} className="bg-primary text-on-primary px-6 py-3 rounded-sm uppercase font-bold text-center mt-4">
            Anmelden
          </a>
        </div>
      )}
    </nav>
  );
}
