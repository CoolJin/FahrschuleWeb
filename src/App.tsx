/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Process from './components/Process';
import Team from './components/Team';
import Fleet from './components/Fleet';
import Pricing from './components/Pricing';
import Schedule from './components/Schedule';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Process />
        <Team />
        <Fleet />
        <Pricing />
        <Schedule />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
