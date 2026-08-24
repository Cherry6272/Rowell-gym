import { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { GymSection } from './components/GymSection';
import { FloorMap } from './components/FloorMap';
import { EquipmentIndex } from './components/EquipmentIndex';
import { TrainingPrograms } from './components/TrainingPrograms';
import { PeopleRoster } from './components/PeopleRoster';
import { MembershipSection } from './components/MembershipSection';
import { FilmstripGallery } from './components/FilmstripGallery';
import { WeightPlate3D } from './components/WeightPlate3D';
import { JournalSection } from './components/JournalSection';
import { LocationSection } from './components/LocationSection';
import { BookVisitModal } from './components/BookVisitModal';
import { Footer } from './components/Footer';

export function App() {
  const [bookVisitOpen, setBookVisitOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('gym');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['gym', 'equipment', 'training', 'people', 'membership', 'gallery', 'journal', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F0E8] text-[#111111] font-sans antialiased selection:bg-[#2455FF] selection:text-[#F2F0E8] relative">
      {/* Precision Custom Cursor */}
      <CustomCursor />

      {/* Technical Navigation Header */}
      <Header
        onOpenBookVisit={() => setBookVisitOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Magazine Cover Content Flow */}
      <main className="relative z-10">
        {/* Cover / Hero */}
        <Hero onOpenBookVisit={() => setBookVisitOpen(true)} />

        {/* Continuous Cobalt Marquee Ticker */}
        <Ticker />

        {/* 01 / THE GYM */}
        <GymSection />

        {/* INTERACTIVE ARCHITECTURAL FLOOR MAP */}
        <FloorMap />

        {/* 02 / EQUIPMENT CATALOGUE */}
        <EquipmentIndex onOpenBookVisit={() => setBookVisitOpen(true)} />

        {/* 3D ATHLETIC HARDWARE ACCENT */}
        <WeightPlate3D />

        {/* 03 / TRAINING METHODOLOGY */}
        <TrainingPrograms onOpenBookVisit={() => setBookVisitOpen(true)} />

        {/* 04 / PEOPLE ON THE FLOOR */}
        <PeopleRoster onOpenBookVisit={() => setBookVisitOpen(true)} />

        {/* 05 / MEMBERSHIP MATRIX & CALCULATOR */}
        <MembershipSection onOpenBookVisit={() => setBookVisitOpen(true)} />

        {/* 06 / THE SPACE HORIZONTAL FILMSTRIP GALLERY */}
        <FilmstripGallery />

        {/* 07 / ROWELL JOURNAL */}
        <JournalSection onOpenBookVisit={() => setBookVisitOpen(true)} />

        {/* LOCATION & FIND THE FLOOR */}
        <LocationSection onOpenBookVisit={() => setBookVisitOpen(true)} />
      </main>

      {/* SEE YOU ON THE FLOOR FOOTER */}
      <Footer onOpenBookVisit={() => setBookVisitOpen(true)} />

      {/* Global Book Visit Modal */}
      <BookVisitModal
        isOpen={bookVisitOpen}
        onClose={() => setBookVisitOpen(false)}
      />
    </div>
  );
}

export default App;
