"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Phone, Mail, Globe, X, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import QuickConsultationModal from './QuickConsultationModal';
import Image from 'next/image';

export default function Navigation() {

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/leadership', label: 'Leadership' },
    { href: '/countries', label: 'Countries' },
  ];


  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled ? "py-3 bg-white/80 backdrop-blur-lg shadow-md" : "py-6 bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div>
              <Image 
                  src="https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776684082/Screenshot_2026-04-20_172053_li5ltp.png"
                  alt="Liven Overseas Logo"
                  width={80}
                  height={80}
                  className="rounded-full mb-2 shadow-lg"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-full text-xl font-bold transition-all duration-300 relative group",
                    isActive ? "text-blue-600" : "text-orange-500 hover:text-blue-600"
                  )}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-blue-50 rounded-full -z-0"
                      transition={{ type: "spring" as const, bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-4 transition-all duration-300"></span>
                </Link>
              );
            })}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="tel:+8801629777714" className="flex items-center group">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mr-2 group-hover:bg-blue-600 transition-colors duration-300">
                <Phone className="h-4 w-4 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <span className="text-sm font-bold text-orange-500 group-hover:text-blue-600 transition-colors">+880 1629777714</span>
            </a>
            <QuickConsultationModal>
              <Button size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 hover:translate-y-[-2px] transition-all duration-300 px-8 text-white">
                Consult Now
              </Button>
            </QuickConsultationModal>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full hover:bg-gray-100"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetContent side="right" className="p-0 border-none w-full sm:max-w-md overflow-hidden">
              <div className="flex flex-col h-full bg-white">
                <div className="p-6 flex justify-between items-center border-b">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-7 w-7 text-blue-600" />
                    <span className="font-heading font-bold text-lg">Liven Overseas</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-6 w-6" />
                  </Button>
                </div>
                
                <div className="flex-1 overflow-y-auto py-8 px-6">
                  <div className="space-y-2">
                    {navLinks.map((link, i) => (
                      <motion.div
                        key={link.href}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="flex justify-between items-center py-4 px-4 rounded-2xl hover:bg-blue-50 group transition-colors"
                        >
                          <span className="text-xl font-bold text-blue-950 group-hover:text-blue-600">{link.label}</span>
                          <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="mt-12 p-8 rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-200">
                    <h3 className="text-xl font-bold mb-4">Start Your Journey</h3>
                    <p className="text-blue-100 mb-6 text-sm">Need professional guidance? Our experts are here to help you every step of the way.</p>
                    <QuickConsultationModal>
                      <Button variant="secondary" className="w-full rounded-xl font-bold py-6">
                        Book a Consultation
                      </Button>
                    </QuickConsultationModal>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 border-t">
                  <div className="flex flex-col space-y-4">
                    <a href="tel:+8801629777714" className="flex items-center space-x-3 text-gray-600">
                      <Phone className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">+880 1629777714</span>
                    </a>
                    <a href="mailto:liven.oversea@gmail.com" className="flex items-center space-x-3 text-gray-600">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">liven.oversea@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        )}
      </AnimatePresence>
    </nav>
  );
}