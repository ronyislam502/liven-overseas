"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, X, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { icon: <MessageCircle className="h-6 w-6" />, label: "WhatsApp", color: "bg-green-500", href: "https://wa.me/8801629777714" },
    { icon: <Phone className="h-5 w-5" />, label: "Call Us", color: "bg-blue-600", href: "tel:+8801629777714" },
    { icon: <Mail className="h-5 w-5" />, label: "Email", color: "bg-purple-600", href: "mailto:liven.oversea@gmail.com" },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-end mb-4 space-y-4">
            {actions.map((action, index) => (
              <motion.a
                key={index}
                href={action.href}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center group"
              >
                <span className="mr-3 px-3 py-1 bg-white shadow-lg rounded-lg text-sm font-bold text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity">
                  {action.label}
                </span>
                <div className={`p-4 rounded-full text-white shadow-xl ${action.color} hover:scale-110 transition-transform`}>
                  {action.icon}
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-5 rounded-full shadow-2xl transition-all duration-500 transform ${isOpen ? 'bg-gray-900 rotate-90' : 'bg-blue-600 hover:scale-110'}`}
      >
        <div className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-20 pointer-events-none"></div>
        {isOpen ? (
          <X className="h-7 w-7 text-white" />
        ) : (
          <MessageCircle className="h-7 w-7 text-white" />
        )}
      </button>
    </div>
  );
}
