import { MapPin, Clock, Calendar } from 'lucide-react';

export default function Schedule() {
  return (
    <section className="py-20 bg-surface border-t border-gray-300/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Theory Schedule */}
          <div>
            <h2 className="text-4xl font-bold uppercase text-primary mb-8">Theorie-Zeiten</h2>
            <div className="bg-surface border border-gray-300/20 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-300/10">
                  <tr>
                    <th className="p-4 font-bold uppercase text-sm text-gray-200">Tag</th>
                    <th className="p-4 font-bold uppercase text-sm text-gray-200">Thema</th>
                    <th className="p-4 font-bold uppercase text-sm text-gray-200">Uhrzeit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300/10">
                  <tr className="hover:bg-gray-300/5 transition-colors">
                    <td className="p-4 font-medium">Montag</td>
                    <td className="p-4 text-gray-200">Grundstoff</td>
                    <td className="p-4 text-primary font-mono">18:30 - 20:00</td>
                  </tr>
                  <tr className="hover:bg-gray-300/5 transition-colors">
                    <td className="p-4 font-medium">Dienstag</td>
                    <td className="p-4 text-gray-200">Klassenspezifisch (B)</td>
                    <td className="p-4 text-primary font-mono">18:30 - 20:00</td>
                  </tr>
                  <tr className="hover:bg-gray-300/5 transition-colors">
                    <td className="p-4 font-medium">Mittwoch</td>
                    <td className="p-4 text-gray-200">Grundstoff</td>
                    <td className="p-4 text-primary font-mono">18:30 - 20:00</td>
                  </tr>
                  <tr className="hover:bg-gray-300/5 transition-colors">
                    <td className="p-4 font-medium">Donnerstag</td>
                    <td className="p-4 text-gray-200">Klassenspezifisch (A)</td>
                    <td className="p-4 text-primary font-mono">18:30 - 20:00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-gray-300 flex items-center gap-2">
              <Calendar size={16} />
              Einstieg jederzeit möglich. Keine Voranmeldung für die Theorie nötig.
            </p>
          </div>

          {/* Locations */}
          <div>
            <h2 className="text-4xl font-bold uppercase text-secondary mb-8">Standorte</h2>
            <div className="space-y-6">
              <div className="bg-surface border border-gray-300/20 rounded-xl p-6 hover:border-secondary transition-colors">
                <h3 className="text-2xl font-bold uppercase mb-4">Hauptfiliale Zentrum</h3>
                <div className="space-y-3 text-gray-200">
                  <p className="flex items-start gap-3">
                    <MapPin className="text-secondary shrink-0 mt-1" size={20} />
                    <span>Musterstraße 12<br/>73525 Schwäbisch Gmünd</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock className="text-secondary shrink-0 mt-1" size={20} />
                    <span>Bürozeiten:<br/>Mo - Fr: 15:00 - 18:00 Uhr</span>
                  </p>
                </div>
              </div>
              
              <div className="bg-surface border border-gray-300/20 rounded-xl p-6 hover:border-secondary transition-colors">
                <h3 className="text-2xl font-bold uppercase mb-4">Filiale Bettringen</h3>
                <div className="space-y-3 text-gray-200">
                  <p className="flex items-start gap-3">
                    <MapPin className="text-secondary shrink-0 mt-1" size={20} />
                    <span>Beispielweg 45<br/>73529 Schwäbisch Gmünd</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock className="text-secondary shrink-0 mt-1" size={20} />
                    <span>Bürozeiten:<br/>Di & Do: 16:00 - 18:00 Uhr</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
