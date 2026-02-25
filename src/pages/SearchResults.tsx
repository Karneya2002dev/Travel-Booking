import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { setResults, setLoading } from '@/store/searchSlice';
import { setSelectedBus } from '@/store/bookingSlice';
import { buses } from '@/constants/mockData';
import { Bus } from '@/types';
import SearchBar from '@/components/SearchBar';
import BusCard from '@/components/BusCard';
import FilterSidebar from '@/components/FilterSidebar';
import SkeletonLoader from '@/components/SkeletonLoader';
import { motion } from 'framer-motion';

const SearchResults = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { results, loading, filters, from, to, date } = useAppSelector(s => s.search);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    dispatch(setLoading(true));
    const timer = setTimeout(() => {
      dispatch(setResults(buses));
      dispatch(setLoading(false));
    }, 1200);
    return () => clearTimeout(timer);
  }, [dispatch, from, to, date]);

  const filteredResults = results
    .filter(b => {
      if (filters.busType.length && !filters.busType.includes(b.type)) return false;
      if (b.price > filters.priceRange[1]) return false;
      if (b.rating < filters.rating) return false;
      return true;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case 'price_low': return a.price - b.price;
        case 'price_high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        default: return 0;
      }
    });

  const handleViewSeats = (bus: Bus) => {
    dispatch(setSelectedBus(bus));
    navigate('/seats');
  };

  return (
    <div className="container py-6">
      <SearchBar sticky />

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {from && to ? `${from} → ${to}` : 'All routes'} · {filteredResults.length} buses found
        </p>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden px-3 py-1.5 text-sm bg-secondary rounded-lg"
        >
          Filters
        </button>
      </div>

      <div className="mt-4 flex gap-6">
        {/* Sidebar */}
        <div className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-72 shrink-0`}>
          <FilterSidebar />
        </div>

        {/* Results */}
        <div className="flex-1 space-y-4">
          {loading ? (
            <SkeletonLoader count={4} />
          ) : filteredResults.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg font-semibold mb-1">No buses found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
            </div>
          ) : (
            filteredResults.map(bus => (
              <BusCard key={bus.id} bus={bus} onViewSeats={handleViewSeats} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
