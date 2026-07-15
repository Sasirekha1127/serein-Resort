import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import FacilitiesSection from '../components/FacilitiesSection';
import ReviewsSection from '../components/ReviewsSection';
import AboutSection from '../components/AboutSection';
import CTASection from '../components/CTASection';
import RoomCard from '../../components/RoomCard';
import Loader from '../../components/Loader';
import { roomService } from '../../services/roomService';
import { useToast } from '../../context/ToastContext';
import { useScrollReveal, viewportOnce } from '../../hooks/useScrollReveal';
import Button from '../../components/Button';

export default function Home() {
  const { showToast } = useToast();
  const { container } = useScrollReveal();

  const [featured, setFeatured] = useState([]);
  const [popular, setPopular] = useState([]);
  const [allRooms, setAllRooms] = useState([]);

  const [loading, setLoading] = useState(true);

  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    Promise.all([roomService.getFeatured(), roomService.getPopular(), roomService.getAll()]).then(
      ([featuredRooms, popularRooms, allRoomsData]) => {
        setFeatured(featuredRooms);
        setPopular(popularRooms);
        setAllRooms(allRoomsData);
        setLoading(false);
      }
    );
  }, []);

  const handleSearch = ({ checkIn, checkOut, guests }) => {
    if (!checkIn || !checkOut) {
      showToast('Please choose your check-in and check-out dates.', 'error');
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    if (checkIn < today) {
      showToast('Check-in date cannot be in the past.', 'error');
      return;
    }
    if (checkOut <= checkIn) {
      showToast('Check-out date must be later than the check-in date.', 'error');
      return;
    }

    setIsSearching(true);
    setSearchLoading(true);

    // Simulate network delay for UX
    setTimeout(() => {
      // Filter based on capacity. In a real app we'd check bookings for availability too!
      const results = allRooms.filter(room => room.capacity >= guests);
      setSearchResults(results);
      setSearchLoading(false);

      const el = document.getElementById('search-results');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 450);
  };

  const clearSearch = () => {
    setIsSearching(false);
    setSearchResults([]);
  };

  return (
    <div>
      <Hero onSearch={handleSearch} />

      {isSearching && (
        <section id="search-results" className="py-24 bg-ivory-50 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
              <SectionHeading
                eyebrow="Search Results"
                title="Available Rooms"
                description="Showing rooms that match your stay duration and accommodate your party size."
              />
              <Button onClick={clearSearch} variant="outline" size="sm" icon={X}>
                Clear Search
              </Button>
            </div>

            {searchLoading ? (
              <Loader label="Checking availability" />
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((room, i) => (
                  <RoomCard key={room.id} room={room} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-ivory-100 rounded-3xl border border-ivory-300">
                <p className="font-display text-2xl text-ink-950 mb-3">No rooms available.</p>
                <p className="text-sm text-ink-700/80 max-w-md mx-auto">
                  Unfortunately, we don't have any rooms matching your criteria at this moment. Try adjusting your dates or the number of guests.
                </p>
                <Button onClick={clearSearch} variant="outline" className="mt-8">
                  View All Rooms
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      {!isSearching && (
        <>
          {/* Featured Rooms */}
          <section className="py-24">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="flex items-end justify-between flex-wrap gap-6">
                <SectionHeading
                  eyebrow="Handpicked Stays"
                  title="Featured Accommodations"
                />
                <Link to="/rooms" className="hidden sm:flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-gold-600 group">
                  View All Rooms <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {loading ? (
                <Loader label="Loading Featured Rooms" />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
                  {featured.map((room, i) => (
                    <RoomCard key={room.id} room={room} index={i} />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Popular Rooms */}
          <section className="py-24 bg-ivory-100">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <SectionHeading
                eyebrow="Guest Favorites"
                title="Popular Rooms This Season"
              />
              {loading ? (
                <Loader label="Loading Popular Rooms" />
              ) : (
                <motion.div
                  variants={container}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14"
                >
                  {popular.map((room, i) => (
                    <RoomCard key={room.id} room={room} index={i} />
                  ))}
                </motion.div>
              )}
            </div>
          </section>
        </>
      )}

      <FacilitiesSection />
      <AboutSection />
      <ReviewsSection />
      <CTASection />
    </div>
  );
}
