"use client";

import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function Counter({ value, suffix = "" }: { value: string, suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/[^0-9]/g, ''));

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}{suffix || (value.includes('+') ? '+' : '')}
    </span>
  );
}

export default function StatsSection() {
  const stats = [
    { number: "1000+", label: "Placements", color: "from-blue-400 to-blue-200" },
    { number: "20+", label: "Countries", color: "from-green-400 to-green-200" },
    { number: "500+", label: "Visas", color: "from-purple-400 to-purple-200" },
    { number: "15+", label: "Years", color: "from-orange-400 to-orange-200" },
    { number: "50+", label: "Partners", color: "from-red-400 to-red-200" },
    { number: "24/7", label: "Support", color: "from-teal-400 to-teal-200", isTime: true }
  ];

  return (
    <section className="py-32 px-4 relative overflow-hidden bg-gray-950">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-black text-white mb-6 tracking-tight">
            Our Impact in <span className="text-blue-500">Numbers</span>
          </h2>
          <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto font-medium">
            A decade of excellence, thousands of lives transformed, and a global 
            network that never stops growing.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative z-10 text-center">
                <div className={`text-5xl md:text-6xl font-heading font-black mb-4 bg-clip-text text-transparent bg-gradient-to-br ${stat.color}`}>
                  {stat.isTime ? stat.number : <Counter value={stat.number} />}
                </div>
                <div className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">
                  {stat.label}
                </div>
              </div>
              
              {/* Hover Glow */}
              <div className="absolute -inset-4 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}