"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Heart, Users, Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AboutSection() {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-blue-600 group-hover:text-white" />,
      title: "Excellence",
      description: "Committed to delivering world-class services with uncompromising quality standards."
    },
    {
      icon: <Heart className="h-8 w-8 text-red-500 group-hover:text-white" />,
      title: "Trust", 
      description: "Building lasting relationships through transparency, integrity, and ethical practices."
    },
    {
      icon: <Users className="h-8 w-8 text-green-600 group-hover:text-white" />,
      title: "Customer-First",
      description: "Putting our clients' needs at the center of everything we do."
    },
    {
      icon: <Globe className="h-8 w-8 text-purple-600 group-hover:text-white" />,
      title: "Innovation",
      description: "Embracing cutting-edge solutions to simplify global mobility."
    }
  ];

  return (
    <section className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-blue-50 text-blue-700 hover:bg-blue-100 border-none px-4 py-1 font-bold">
              About Liven Overseas Ltd.
            </Badge>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-gray-900 mb-8 leading-tight tracking-tight">
              Connecting People with <span className="text-blue-600">Global Opportunities</span>
            </h2>
            <div className="space-y-6">
              <p className="text-xl text-gray-600 leading-relaxed font-medium">
                A dynamic and trusted organization specializing in global education, manpower recruitment, 
                visa assistance, and premium travel services.
              </p>
              <p className="text-lg text-gray-500 leading-relaxed">
                Over the years, we have successfully helped thousands of students and professionals pursue 
                their dreams abroad. Our dedication to quality and integrity has earned us a strong 
                reputation as a leader in global mobility solutions.
              </p>
              <div className="pt-4">
                <Link href="/about">
                  <Button className="rounded-2xl h-14 px-8 font-bold bg-gray-900 shadow-xl group text-white border-none">
                    Learn Our Story
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-600/5 rounded-[40px] -z-10 rotate-3 animate-pulse"></div>
            <Image 
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg" 
              alt="Global connectivity" 
              fill
              className="rounded-[32px] shadow-2xl object-cover"
            />
            <div className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/50 max-w-xs">
              <p className="text-blue-600 font-black text-3xl mb-1">15+</p>
              <p className="text-gray-900 font-bold">Years of excellence in global services</p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-black text-gray-900 mb-6 tracking-tight"
          >
            Our <span className="text-blue-600">Core Values</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto font-medium"
          >
            The principles that guide us in delivering exceptional service to our clients worldwide.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center hover:shadow-2xl transition-all duration-500 group border-none bg-gray-50/50 hover:bg-white p-4 h-full">
                <CardContent className="p-8">
                  <div className="w-20 h-20 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                    <div className="transition-colors duration-500">
                      {value.icon}
                    </div>
                  </div>
                  <h4 className="text-2xl font-heading font-black text-gray-900 mb-4 tracking-tight">{value.title}</h4>
                  <p className="text-gray-600 font-medium leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}