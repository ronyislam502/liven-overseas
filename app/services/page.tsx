import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  GraduationCap, 
  Users, 
  FileCheck, 
  Plane, 
  MapPin, 
  Heart,
  ArrowRight,
  CheckCircle 
} from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: <GraduationCap className="h-12 w-12 text-blue-600" />,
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
      icon: <Users className="h-12 w-12 text-green-600" />,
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
      icon: <FileCheck className="h-12 w-12 text-purple-600" />,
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
      icon: <Plane className="h-12 w-12 text-orange-600" />,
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
      icon: <MapPin className="h-12 w-12 text-red-600" />,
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
      icon: <Heart className="h-12 w-12 text-teal-600" />,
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
              <Card key={index} className={`${service.bgColor} ${service.borderColor} border-2 hover:shadow-xl transition-all group`}>
                <CardHeader className="pb-4">
                  <div className="flex items-start space-x-4">
                    <div className="group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                        {service.title}
                      </CardTitle>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">What We Offer:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-700">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Popular Destinations:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.countries.map((country, countryIndex) => (
                        <Badge key={countryIndex} variant="secondary" className="text-xs">
                          {country}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full group-hover:shadow-lg transition-all">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}