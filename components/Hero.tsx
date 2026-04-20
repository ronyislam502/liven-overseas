"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, GraduationCap, Plane, FileCheck, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import QuickConsultationModal from './QuickConsultationModal';

const slides = [
  {
    badge: "Trusted by 10k+ Clients",
    title: "Bridge Your Future to the World.",
    highlight: "Future",
    description: "Whether it's chasing academic dreams or professional growth, we provide unrivaled expertise in global mobility and recruitment.",
    image: "/hero_bg.png",
    color: "text-blue-600"
  },
  {
    badge: "Expert Manpower Solutions",
    title: "Global Careers, Local Experts.",
    highlight: "Careers",
    description: "Connecting skilled professionals with leading international opportunities across the globe with precision and care.",
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
    color: "text-indigo-600"
  },
  {
    badge: "Global Visa Assistance",
    title: "Seamless Access to the Globe.",
    highlight: "Globe",
    description: "Navigate complex visa requirements with ease. Our experts ensure a smooth transition to your next international destination.",
    image: "https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg",
    color: "text-teal-600"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentSlide((prev) => (prev + newDirection + slides.length) % slides.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.8 },
        scale: { duration: 1.2, ease: "easeOut" as const }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    })
  };

  const textVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.2 + i * 0.1,
        duration: 0.8,
        ease: "easeOut" as const
      }
    })
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-20 overflow-hidden bg-gray-900">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 z-0"
        >
          <Image 
            src={slide.image} 
            alt={slide.title} 
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-900/80 to-transparent"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {/* Badge */}
              <motion.div 
                custom={0}
                variants={textVariants}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8"
              >
                <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="text-sm font-bold text-white uppercase tracking-wider">{slide.badge}</span>
              </motion.div>
              
              <motion.h1 
                custom={1}
                variants={textVariants}
                className="text-5xl md:text-8xl font-heading font-black text-white mb-8 leading-[0.9] tracking-tight"
              >
                {slide.title.split(slide.highlight)[0]}
                <span className={slide.color}>{slide.highlight}</span>
                {slide.title.split(slide.highlight)[1]}
              </motion.h1>
              
              <motion.p 
                custom={2}
                variants={textVariants}
                className="text-lg md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl font-medium"
              >
                {slide.description}
              </motion.p>

              <motion.div 
                custom={3}
                variants={textVariants}
                className="flex flex-col sm:flex-row gap-5 items-center"
              >
                <QuickConsultationModal>
                  <Button size="xl" className="w-full sm:w-auto rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold px-10 py-8 shadow-xl shadow-blue-500/20 group text-white border-none">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </QuickConsultationModal>
                
                <div className="flex items-center space-x-8 text-gray-300 font-bold text-sm bg-white/5 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/10">
                  <div className="flex items-center">
                    <CheckCircle2 className="h-5 w-5 text-blue-500 mr-2" />
                    Expert Advice
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="h-5 w-5 text-blue-500 mr-2" />
                    Global Network
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-10 right-10 z-20 flex space-x-4">
        <button 
          onClick={() => paginate(-1)}
          className="p-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/20 transition-all"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button 
          onClick={() => paginate(1)}
          className="p-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/20 transition-all"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentSlide ? 1 : -1);
              setCurrentSlide(index);
            }}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentSlide ? "w-12 bg-blue-600" : "w-2 bg-white/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}