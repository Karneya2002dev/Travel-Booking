import { SearchFilters } from '@/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { setFilters } from '@/store/searchSlice';
import { SlidersHorizontal } from 'lucide-react';

const busTypes = ['AC Sleeper', 'AC Seater', 'Non-AC Sleeper', 'Non-AC Seater', 'Volvo AC'];
const departureTimes = ['Before 6 AM', '6 AM - 12 PM', '12 PM - 6 PM', 'After 6 PM'];

const FilterSidebar = () => {
  const dispatch = useAppDispatch();
  const { filters } = useAppSelector(s => s.search);

  const toggleBusType = (type: string) => {
    const types = filters.busType.includes(type)
      ? filters.busType.filter(t => t !== type)
      : [...filters.busType, type];
    dispatch(setFilters({ busType: types }));
  };

  const toggleDepartureTime = (time: string) => {
    const times = filters.departureTime.includes(time)
      ? filters.departureTime.filter(t => t !== time)
      : [...filters.departureTime, time];
    dispatch(setFilters({ departureTime: times }));
  };

  return (
    <div className="bg-card rounded-xl border p-5 space-y-6">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-sm">Filters</h3>
      </div>

      {/* Sort */}
      <div>
        <h4 className="text-xs font-medium text-muted-foreground mb-2">Sort By</h4>
        <select
          value={filters.sortBy}
          onChange={e => dispatch(setFilters({ sortBy: e.target.value as SearchFilters['sortBy'] }))}
          className="w-full p-2 rounded-lg bg-secondary text-sm border-0 outline-none"
        >
          <option value="price_low">Price: Low → High</option>
          <option value="price_high">Price: High → Low</option>
          <option value="departure">Departure Time</option>
          <option value="duration">Duration</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      {/* Bus Type */}
      <div>
        <h4 className="text-xs font-medium text-muted-foreground mb-2">Bus Type</h4>
        <div className="space-y-2">
          {busTypes.map(t => (
            <label key={t} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.busType.includes(t)}
                onChange={() => toggleBusType(t)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span className="text-sm">{t}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Departure Time */}
      <div>
        <h4 className="text-xs font-medium text-muted-foreground mb-2">Departure Time</h4>
        <div className="space-y-2">
          {departureTimes.map(t => (
            <label key={t} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.departureTime.includes(t)}
                onChange={() => toggleDepartureTime(t)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span className="text-sm">{t}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-medium text-muted-foreground mb-2">
          Price Range: ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
        </h4>
        <input
          type="range"
          min={0}
          max={2000}
          step={50}
          value={filters.priceRange[1]}
          onChange={e => dispatch(setFilters({ priceRange: [0, Number(e.target.value)] }))}
          className="w-full accent-primary"
        />
      </div>

      {/* Rating */}
      <div>
        <h4 className="text-xs font-medium text-muted-foreground mb-2">Min Rating: {filters.rating}+</h4>
        <input
          type="range"
          min={0}
          max={5}
          step={0.5}
          value={filters.rating}
          onChange={e => dispatch(setFilters({ rating: Number(e.target.value) }))}
          className="w-full accent-primary"
        />
      </div>
    </div>
  );
};

export default FilterSidebar;
