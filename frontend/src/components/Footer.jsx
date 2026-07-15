import { Link } from 'react-router-dom';
import { Camera, MessageCircle, Link2, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ivory-50 text-ink-700 border-t border-ivory-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-xl text-ink-950 mb-4">
            <span className="h-8 w-8 rounded-full bg-gold-500 text-white flex items-center justify-center text-sm font-semibold">S</span>
            Serein
          </Link>
          <p className="text-sm text-ink-700 leading-relaxed">
            A serene coastline sanctuary where every detail is meticulously curated to provide an unforgettable luxury experience.
          </p>
          <div className="flex gap-3 mt-5">
            {[Link2, Camera, MessageCircle].map((Icon, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-full border border-ivory-300 flex items-center justify-center text-ink-700 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-colors">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-base text-ink-950 mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm text-ink-700">
            <li><Link to="/" className="hover:text-gold-500 transition-colors">Home</Link></li>
            <li><Link to="/rooms" className="hover:text-gold-500 transition-colors">Rooms & Suites</Link></li>
            <li><Link to="/about" className="hover:text-gold-500 transition-colors">About the Resort</Link></li>
            <li><Link to="/login" className="hover:text-gold-500 transition-colors">Guest Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-ink-950 mb-4">Guest Care</h4>
          <ul className="space-y-2.5 text-sm text-ink-700">
            <li><a href="#" className="hover:text-gold-500 transition-colors">Cancellation Policy</a></li>
            <li><a href="#" className="hover:text-gold-500 transition-colors">FAQs</a></li>
            <li><a href="#" className="hover:text-gold-500 transition-colors">Terms of Stay</a></li>
            <li><a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-ink-950 mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm text-ink-700">
            <li className="flex items-center gap-2"><MapPin size={15} className="text-gold-500 shrink-0" /> Marina Coast Road, Chennai</li>
            <li className="flex items-center gap-2"><Phone size={15} className="text-gold-500 shrink-0" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail size={15} className="text-gold-500 shrink-0" /> stay@sereinresort.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory-300 py-5 text-center text-xs text-ink-600">
        © {new Date().getFullYear()} Serein Resort & Spa. All rights reserved.
      </div>
    </footer>
  );
}
