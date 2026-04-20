import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight,
  CheckCircle 
} from 'lucide-react';

export default function ServicesPage() {
// ... existing services array ...
// (Note: I will replace the imports and the rendering logic below)
  const services = [
    {
      image: "https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg",
      title: "Study Abroad",
      description: "Comprehensive guidance for admissions, scholarships, and student visas in top-ranked institutions worldwide.",
      features: [
        "University selection and application assistance",
        "Scholarship guidance and application support", 
        "Student visa processing and documentation",
        "Pre-departure orientation and support",
        "Accommodation assistance",
        "Education loan guidance"
      ],
      countries: ["USA", "UK", "Canada", "Australia", "Europe"],
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
      title: "Manpower Solutions",
      description: "Recruitment and placement of skilled, semi-skilled, and professional workers in international markets.",
      features: [
        "Professional skill assessment and matching",
        "CV preparation and interview coaching",
        "Work permit and visa processing",
        "Pre-deployment training programs",
        "Employer matching services",
        "Post-placement support"
      ],
      countries: ["UAE", "Saudi Arabia", "Qatar", "Malaysia", "Singapore"],
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      image: "https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg",
      title: "Visa Processing",
      description: "Fast, accurate, and hassle-free visa services for work, study, and travel purposes.",
      features: [
        "Document preparation and verification",
        "Application submission and tracking",
        "Interview preparation and support",
        "Express processing options",
        "Visa extension services",
        "Multi-entry visa assistance"
      ],
      countries: ["All Countries", "Schengen Zone", "Gulf Countries"],
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      image: "https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg",
      title: "Air Ticketing",
      description: "Competitive domestic and international air ticketing with flexible travel options.",
      features: [
        "Best price guarantees",
        "Flexible booking options",
        "Group discounts available",
        "24/7 booking support",
        "Travel insurance assistance",
        "Special corporate rates"
      ],
      countries: ["Worldwide Destinations"],
      bgColor: "bg-orange-50", 
      borderColor: "border-orange-200"
    },
    {
      image: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg",
      title: "Tours & Travel",
      description: "Customized holiday packages, corporate travel solutions, and adventure trips.",
      features: [
        "Custom itinerary planning",
        "Hotel and accommodation bookings",
        "Local tour guide arrangements",
        "Transportation services",
        "Travel insurance coverage",
        "Emergency support services"
      ],
      countries: ["Thailand", "Malaysia", "Singapore", "Maldives", "Indonesia"],
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    },
    {
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776677744/unnamed_uv7jcu.jpg",
      title: "Hajj & Umrah Packages",
      description: "Complete spiritual travel arrangements with flights, visas, accommodation, and ground support.",
      features: [
        "Complete package arrangements",
        "Visa processing for Saudi Arabia",
        "Hotel bookings in Mecca and Medina",
        "Transportation and ground support",
        "Experienced tour guides",
        "24/7 assistance during pilgrimage"
      ],
      countries: ["Saudi Arabia"],
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Our Services
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Services for
            <span className="text-blue-600 block">Global Success</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From education to employment, travel to immigration - we provide comprehensive 
            solutions tailored to your international needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className={`${service.bgColor} ${service.borderColor} border-0 overflow-hidden hover:shadow-2xl transition-all group flex flex-col`}>
                <div className="relative h-64 w-full overflow-hidden">
                  <Image 
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <CardTitle className="text-3xl font-bold text-white mb-2">
                      {service.title}
                    </CardTitle>
                  </div>
                </div>

                <CardContent className="p-8 flex flex-col h-full">
                  <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                      <span className="w-8 h-1 bg-blue-600 mr-3 rounded-full"></span>
                      Key Features
                    </h4>
                    <div className="grid grid-cols-1 gap-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-gray-700">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-auto">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                      <span className="w-8 h-1 bg-blue-600 mr-3 rounded-full"></span>
                      Destinations
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.countries.map((country, countryIndex) => (
                        <Badge key={countryIndex} variant="secondary" className="px-3 py-1 bg-white/50 border-gray-200 text-gray-700 font-semibold">
                          {country}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}