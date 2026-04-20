"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ServicesOverview() {
  const services = [
    {
      image: "https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg",
      title: "Study Abroad",
      description: "Global admissions, scholarship assistance, and student visa processing for top institutions.",
      features: ["University Admissions", "Scholarship Support", "Student Visa"],
      color: "blue"
    },
    {
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
      title: "Manpower Solutions", 
      description: "Recruitment and placement of skilled professionals in international markets.",
      features: ["Professional Recruitment", "Skills Assessment", "Job Placement"],
      color: "indigo"
    },
    {
      image: "https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg",
      title: "Visa Processing",
      description: "Fast, accurate visa services for work, study, and travel purposes worldwide.",
      features: ["Tourist & Business", "Work Permits", "Hassle-free"],
      color: "purple"
    },
    {
      image: "https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg",
      title: "Air Ticketing",
      description: "Competitive domestic and international air ticketing with flexible options.",
      features: ["International Flights", "Group Bookings", "Flexible Dates"],
      color: "teal"
    },
    {
      image: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg",
      title: "Tours & Travel",
      description: "Customized holiday packages, corporate travel, and adventure trips.",
      features: ["Holiday Packages", "Corporate Travel", "Adventure Tours"],
      color: "orange"
    },
    {
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776677744/unnamed_uv7jcu.jpg",
      title: "Hajj & Umrah",
      description: "Complete spiritual travel arrangements with flights, visas, and ground support.",
      features: ["Complete Packages", "Visa Support", "Accommodation"],
      color: "red"
    }
  ];

  const colorMap = {
    blue: "from-blue-500 to-blue-600 text-blue-600 bg-blue-50",
    indigo: "from-indigo-500 to-indigo-600 text-indigo-600 bg-indigo-50",
    purple: "from-purple-500 to-purple-600 text-purple-600 bg-purple-50",
    teal: "from-teal-500 to-teal-600 text-teal-600 bg-teal-50",
    orange: "from-orange-500 to-orange-600 text-orange-600 bg-orange-50",
    red: "from-red-500 to-red-600 text-red-600 bg-red-50"
  };

  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-100 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span>What We Offer</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading font-black text-gray-900 mb-8 tracking-tight"
          >
            Professional <span className="text-blue-600">Global</span> Services
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto font-medium"
          >
            Comprehensive solutions for all your international needs, delivered with 
            unrivaled excellence and global reliability.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group relative overflow-hidden border-none shadow-premium hover:shadow-2xl transition-all duration-500 h-full bg-white flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <CardTitle className="text-2xl font-heading font-black text-white">
                      {service.title}
                    </CardTitle>
                  </div>
                </div>
                
                <CardContent className="px-8 py-8 flex-1 flex flex-col">
                  <p className="text-gray-600 mb-6 font-medium leading-relaxed italic">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm font-bold text-gray-700">
                        <Check className="h-4 w-4 text-blue-600 mr-3 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-auto">
                    <Button 
                      variant="ghost" 
                      className="w-full rounded-xl group/btn hover:bg-blue-600 hover:text-white transition-all py-6 font-bold text-blue-600 border border-blue-50 hover:border-blue-600"
                      asChild
                    >
                      <Link href="/services">
                        View Details
                        <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <p className="text-gray-500 font-bold mb-8 italic">Ready to take the next step towards your global dreams?</p>
            <Link href="/services">
              <Button size="xl" className="rounded-2xl bg-gray-900 hover:bg-black font-bold px-12 py-8 group shadow-xl text-white">
                Start Your Journey Today
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
      </div>
    </section>
  );
}