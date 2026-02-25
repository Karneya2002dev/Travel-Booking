import SearchBar from '@/components/SearchBar';
import { popularRoutes } from '@/constants/mockData';
import { ArrowRight, Shield, Clock, Headphones, Bus, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setSearchParams } from '@/store/searchSlice';

const Index = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleRouteClick = (from: string, to: string) => {
    const date = new Date().toISOString().split('T')[0];
    dispatch(setSearchParams({ from, to, date }));
    navigate('/search');
  };

  const features = [
    { icon: Shield, title: 'Safe Travel', desc: 'Verified operators & safety standards' },
    { icon: Clock, title: 'Easy Booking', desc: 'Book tickets in under 2 minutes' },
    { icon: Headphones, title: '24/7 Support', desc: 'Round the clock customer care' },
    { icon: TrendingUp, title: 'Best Prices', desc: 'Guaranteed lowest fares' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/30 opacity-90" />
        <div className="container relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Travel Made Simple
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              Book bus tickets to 1000+ destinations across India
            </p>
          </motion.div>
          <div className="max-w-4xl mx-auto">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl border p-4 text-center hover-lift"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Routes */}
      <section className="container pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold">Popular Routes</h2>
            <p className="text-sm text-muted-foreground">Most searched bus routes</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularRoutes.map((route, i) => (
            <motion.div
              key={`${route.from}-${route.to}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleRouteClick(route.from, route.to)}
              className="bg-card rounded-xl border p-4 cursor-pointer hover-lift group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-2 flex-1">
                  <span className="font-semibold text-sm">{route.from}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="font-semibold text-sm">{route.to}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Bus className="w-3 h-3" /> {route.buses} buses
                </span>
                <span className="text-sm font-bold text-primary">From ₹{route.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="container pb-16">
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
            Get 50% OFF on First Booking! 🎉
          </h2>
          <p className="text-primary-foreground/80 mb-4">Use code <strong>FIRST50</strong> at checkout</p>
          <button
            onClick={() => navigate('/search')}
            className="px-6 py-3 bg-card text-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Book Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Index;
