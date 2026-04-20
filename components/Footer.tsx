import Link from 'next/link';
import { Globe, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const services = [
    'Study Abroad',
    'Manpower Solutions',
    'Visa Processing',
    'Air Ticketing',
    'Tours & Travel',
    'Hajj & Umrah'
  ];

  const countries = [
    'USA', 'UK', 'Canada', 'Australia',
    'Malaysia', 'UAE', 'Saudi Arabia', 'Qatar'
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Image
                  src="https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776684082/Screenshot_2026-04-20_172053_li5ltp.png"
                  alt="Liven Overseas Logo"
                  width={80}
                  height={80}
                  className="rounded-full mb-4 shadow-lg"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for global education, manpower recruitment, 
              visa assistance, air ticketing, and travel services.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/17PbJPthmD/" target="_blank" rel="noopener noreferrer">
                <Facebook className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              </a>
              {/* <Twitter className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" /> */}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    href="/services" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Popular Destinations</h4>
            <ul className="space-y-2">
              {countries.map((country, index) => (
                <li key={index}>
                  <Link 
                    href="/countries" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {country}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-300 text-sm">
                  Dhaka, Bangladesh
                </span>
              </div>
              <a href="tel:+8801629777714" className="flex items-center space-x-2 group h-6">
                <Phone className="h-4 w-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">+8801629777714</span>
              </a>
              <a href="mailto:liven.oversea@gmail.com" className="flex items-center space-x-2 group h-6">
                <Mail className="h-4 w-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">liven.oversea@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Liven Overseas Ltd. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}