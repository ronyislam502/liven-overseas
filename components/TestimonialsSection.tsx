"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Ahmed",
      role: "MS Student, Toronto",
      content: "Liven Overseas made my dream of studying in Canada a reality. Their guidance was exceptional from application to arrival.",
      rating: 5,
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
    },
    {
      name: "Mohammad Rahman", 
      role: "Software Engineer, Dubai",
      content: "Professional and reliable service for work visa processing. They handled everything smoothly and kept me informed.",
      rating: 5,
      image: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg"
    },
    {
      name: "Fatima Khan",
      role: "Tourist, Malaysia",
      content: "Excellent travel arrangements for our family vacation. Everything was perfectly organized and hassle-free.",
      rating: 5,
      image: "https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gray-50 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-600/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-600/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span>Success Stories</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading font-black text-gray-900 mb-8 tracking-tight"
          >
            What Our <span className="text-blue-600">Clients Say</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto font-medium"
          >
            Real stories from people we've helped achieve their global dreams.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="h-full"
            >
              <Card className="h-full group border-none glass hover:bg-white transition-all duration-500 rounded-[32px] p-2">
                <CardContent className="p-8 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="h-10 w-10 text-blue-600/10 group-hover:text-blue-600/20 transition-colors" />
                  </div>
                  
                  <p className="text-gray-700 mb-8 leading-relaxed font-medium italic text-lg flex-1">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center mt-auto pt-6 border-t border-gray-100">
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                      <Image 
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={56}
                        height={56}
                        className="relative rounded-full object-cover border-2 border-white"
                      />
                    </div>
                    <div className="ml-4">
                      <div className="font-heading font-black text-gray-900 leading-tight">{testimonial.name}</div>
                      <div className="text-sm font-bold text-blue-600">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}