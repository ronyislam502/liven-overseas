import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  Users, 
  FileCheck, 
  Plane, 
  MapPin, 
  Heart,
  ArrowRight 
} from 'lucide-react';

export default function ServicesOverview() {
  const services = [
    {
      icon: <GraduationCap className="h-12 w-12 text-blue-600" />,
      title: "Study Abroad",
      description: "Comprehensive guidance for admissions, scholarships, and student visas in top-ranked institutions worldwide.",
      features: ["University Admissions", "Scholarship Assistance", "Student Visa Processing", "Pre-departure Support"]
    },
    {
      icon: <Users className="h-12 w-12 text-green-600" />,
      title: "Manpower Solutions", 
      description: "Recruitment and placement of skilled, semi-skilled, and professional workers in international markets.",
      features: ["Professional Recruitment", "Skills Assessment", "Work Visa Support", "Job Placement"]
    },
    {
      icon: <FileCheck className="h-12 w-12 text-purple-600" />,
      title: "Visa Processing",
      description: "Fast, accurate, and hassle-free visa services for work, study, and travel purposes.",
      features: ["Tourist Visa", "Business Visa", "Work Visa", "Student Visa"]
    },
    {
      icon: <Plane className="h-12 w-12 text-orange-600" />,
      title: "Air Ticketing",
      description: "Competitive domestic and international air ticketing with flexible travel options.",
      features: ["International Flights", "Domestic Travel", "Group Bookings", "Flexible Dates"]
    },
    {
      icon: <MapPin className="h-12 w-12 text-red-600" />,
      title: "Tours & Travel",
      description: "Customized holiday packages, corporate travel solutions, and adventure trips.",
      features: ["Holiday Packages", "Corporate Travel", "Adventure Tours", "Custom Itineraries"]
    },
    {
      icon: <Heart className="h-12 w-12 text-teal-600" />,
      title: "Hajj & Umrah",
      description: "Complete spiritual travel arrangements with flights, visas, accommodation, and ground support.",
      features: ["Flight Arrangements", "Visa Processing", "Hotel Bookings", "Ground Support"]
    }
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Professional Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions for all your international needs, delivered with excellence and reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white">
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="text-sm text-gray-500 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                      {feature}
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all"
                  asChild
                >
                  <Link href="/services">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
            <Link href="/contact">
              Start Your Journey Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}