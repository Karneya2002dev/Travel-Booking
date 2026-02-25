import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { setSearchParams, swapCities } from '@/store/searchSlice';
import { cities } from '@/constants/mockData';
import { MapPin, Calendar, Search, ArrowRightLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  sticky?: boolean;
}

const SearchBar = ({ sticky }: SearchBarProps) => {
  const dispatch = useAppDispatch();
  const { from, to, date } = useAppSelector(s => s.search);
  const navigate = useNavigate();
  const [localFrom, setLocalFrom] = useState(from);
  const [localTo, setLocalTo] = useState(to);
  const [localDate, setLocalDate] = useState(date || new Date().toISOString().split('T')[0]);

  const handleSearch = () => {
    if (!localFrom || !localTo) return;
    dispatch(setSearchParams({ from: localFrom, to: localTo, date: localDate }));
    navigate('/search');
  };

  const handleSwap = () => {
    const temp = localFrom;
    setLocalFrom(localTo);
    setLocalTo(temp);
    dispatch(swapCities());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-card rounded-2xl shadow-lg border p-4 md:p-6 ${sticky ? 'sticky top-20 z-40' : ''}`}
    >
      <div className="flex flex-col md:flex-row gap-3 md:gap-2 items-stretch md:items-end">
        {/* From */}
        <div className="flex-1">
          <label className="text-xs font-medium text-muted-foreground mb-1 block">From</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            <select
              value={localFrom}
              onChange={e => setLocalFrom(e.target.value)}
              className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm font-medium border-0 focus:ring-2 focus:ring-primary/20 outline-none appearance-none cursor-pointer"
            >
              <option value="">Select City</option>
              {cities.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap button */}
        <button
          onClick={handleSwap}
          className="self-center md:self-end p-2 md:mb-1 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
        >
          <ArrowRightLeft className="w-4 h-4 text-primary" />
        </button>

        {/* To */}
        <div className="flex-1">
          <label className="text-xs font-medium text-muted-foreground mb-1 block">To</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
            <select
              value={localTo}
              onChange={e => setLocalTo(e.target.value)}
              className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm font-medium border-0 focus:ring-2 focus:ring-primary/20 outline-none appearance-none cursor-pointer"
            >
              <option value="">Select City</option>
              {cities.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Date */}
        <div className="flex-1">
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Travel Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="date"
              value={localDate}
              onChange={e => setLocalDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm font-medium border-0 focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>
        </div>

        {/* Search button */}
        <button
          onClick={handleSearch}
          className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
        >
          <Search className="w-4 h-4" />
          Search
        </button>
      </div>
    </motion.div>
  );
};

export default SearchBar;
