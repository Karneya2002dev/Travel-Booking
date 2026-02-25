import { Bus, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-card border-t mt-auto">
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-lg mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Bus className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-gradient">BusGo</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Book bus tickets online with ease. Travel safe, travel smart.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {['About Us', 'Contact', 'FAQs', 'Terms & Conditions'].map(l => (
              <span key={l} className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">{l}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Popular Routes</h4>
          <div className="flex flex-col gap-2">
            {['Mumbai → Pune', 'Delhi → Jaipur', 'Bangalore → Chennai', 'Mumbai → Goa'].map(r => (
              <span key={r} className="text-sm text-muted-foreground">{r}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Contact Us</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" />+91 98765 43210</span>
            <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" />support@busgo.in</span>
            <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />Mumbai, India</span>
          </div>
        </div>
      </div>
      <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
        © 2026 BusGo. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
