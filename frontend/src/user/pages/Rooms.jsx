import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Filters from '../../components/Filters';
import RoomCard from '../../components/RoomCard';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import Pagination from '../../components/Pagination';
import { roomService } from '../../services/roomService';
import { SearchX } from 'lucide-react';

const PAGE_SIZE = 6;

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ type: 'All', maxPrice: Infinity, sort: 'recommended' });

  useEffect(() => {
    roomService.getAll().then((data) => {
      setRooms(data);
      // Set the price ceiling to the highest price in the fetched data
      // so the slider range is correct and no rooms are hidden by default.
      if (data.length > 0) {
        const maxPrice = Math.max(...data.map((r) => r.price ?? 0));
        setFilters((prev) => ({ ...prev, maxPrice }));
      }
      setLoading(false);
    });
  }, []);

  const filteredRooms = useMemo(() => {
    let list = [...rooms];
    if (query.trim()) {
      list = list.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));
    }
    if (filters.type !== 'All') {
      list = list.filter((r) => r.type === filters.type);
    }
    list = list.filter((r) => r.price <= filters.maxPrice);

    if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [rooms, query, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredRooms.length / PAGE_SIZE));
  const pagedRooms = filteredRooms.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Ceiling for the price slider — always the highest price in the fetched data
  const maxPriceCeiling = rooms.length > 0 ? Math.max(...rooms.map((r) => r.price ?? 0)) : 600;

  useEffect(() => setPage(1), [query, filters]);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-gold-600 font-semibold mb-3">Rooms & Suites</p>
        <h1 className="font-display text-4xl text-ink-950">Find Your Ideal Accommodation</h1>
        <p className="text-ink-700 mt-3 max-w-xl">
          {filteredRooms.length} room{filteredRooms.length !== 1 ? 's' : ''} available based on your search criteria.
        </p>
      </motion.div>

      <div className="mb-10">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search accommodations by name..."
          className="w-full sm:w-96 rounded-full border border-ivory-300 bg-ivory-200 px-5 py-3 text-sm text-ink-950 outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/15"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        <div className="lg:sticky lg:top-28 self-start">
          <Filters filters={filters} setFilters={setFilters} maxPriceCeiling={maxPriceCeiling} />
        </div>

        <div>
          {loading ? (
            <Loader label="Loading Accommodations" />
          ) : pagedRooms.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No Accommodations Match Your Search Criteria"
              message="Please refine your filters or try a different search term to explore available rooms."
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {pagedRooms.map((room, i) => (
                  <RoomCard key={room._id} room={room} index={i} />
                ))}
              </div>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
