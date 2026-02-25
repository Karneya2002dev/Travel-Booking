import { BarChart3, Bus, MapPin, Tag, Ticket, TrendingUp, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Total Revenue', value: '₹12,45,000', icon: TrendingUp, change: '+12%' },
  { label: 'Total Bookings', value: '3,245', icon: Ticket, change: '+8%' },
  { label: 'Active Buses', value: '156', icon: Bus, change: '+3%' },
  { label: 'Users', value: '15,680', icon: Users, change: '+15%' },
];

const recentBookings = [
  { pnr: 'PNR7829341', route: 'Mumbai → Pune', amount: '₹850', status: 'Confirmed', date: '2026-02-24' },
  { pnr: 'PNR4521098', route: 'Delhi → Jaipur', amount: '₹450', status: 'Confirmed', date: '2026-02-24' },
  { pnr: 'PNR1234567', route: 'Bangalore → Chennai', amount: '₹550', status: 'Cancelled', date: '2026-02-23' },
  { pnr: 'PNR9876543', route: 'Mumbai → Goa', amount: '₹800', status: 'Confirmed', date: '2026-02-23' },
];

const AdminDashboard = () => {
  return (
    <div className="container py-6">
      <h2 className="text-lg font-bold mb-6">Admin Dashboard</h2>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl border p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <s.icon className="w-5 h-5 text-primary" />
              <span className="text-xs font-medium text-success">{s.change}</span>
            </div>
            <p className="text-xl font-bold">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Tabs nav */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {['Bookings', 'Buses', 'Routes', 'Coupons'].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              i === 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-primary/10'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="bg-card rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-secondary/50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">PNR</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">Route</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">Amount</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map(b => (
                <tr key={b.pnr} className="border-b last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono">{b.pnr}</td>
                  <td className="px-4 py-3 text-sm">{b.route}</td>
                  <td className="px-4 py-3 text-sm font-semibold">{b.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      b.status === 'Confirmed' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
