"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Phone, User, Mail, Globe, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function QuickConsultationModal({ children }: { children: React.ReactNode }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
        {!isSubmitted ? (
          <div className="bg-white">
            <div className="h-2 bg-blue-600 w-full"></div>
            <div className="p-8">
              <DialogHeader className="mb-8">
                <DialogTitle className="text-3xl font-heading font-black text-gray-900 tracking-tight">
                  Start Your <span className="text-blue-600">Global Journey</span>
                </DialogTitle>
                <DialogDescription className="text-base font-medium text-gray-500">
                  Fill out the form below and our experts will contact you within 24 hours.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold text-gray-700">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="name" placeholder="John Doe" className="pl-10 h-12 rounded-xl bg-gray-50 border-gray-100 focus:bg-white transition-all font-medium" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-bold text-gray-700">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="phone" placeholder="+880..." className="pl-10 h-12 rounded-xl bg-gray-50 border-gray-100 focus:bg-white transition-all font-medium" required />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-bold text-gray-700">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input id="email" type="email" placeholder="john@example.com" className="pl-10 h-12 rounded-xl bg-gray-50 border-gray-100 focus:bg-white transition-all font-medium" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="text-sm font-bold text-gray-700">Interested Service</Label>
                  <Select required>
                    <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-gray-100 focus:bg-white transition-all font-medium">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-gray-100">
                      <SelectItem value="study-abroad">Study Abroad</SelectItem>
                      <SelectItem value="manpower">Manpower Solutions</SelectItem>
                      <SelectItem value="visa">Visa Processing</SelectItem>
                      <SelectItem value="travel">Tours & Travel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold shadow-xl shadow-blue-100 mt-4 group"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      Request Free Consultation
                      <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <div className="p-12 text-center bg-white flex flex-col items-center justify-center min-h-[400px]">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" as const, stiffness: 200, damping: 10 }}
              className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </motion.div>
            <h2 className="text-3xl font-heading font-black text-gray-900 mb-4 tracking-tight">Request Received!</h2>
            <p className="text-gray-500 font-medium text-lg max-w-xs mx-auto">
              Thank you for trusting us. One of our experts will contact you very soon.
            </p>
            <Button 
              onClick={() => setIsSubmitted(false)}
              className="mt-8 rounded-xl bg-gray-900 hover:bg-black font-bold px-8"
            >
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
