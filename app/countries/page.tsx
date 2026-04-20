import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';


export default function CountriesPage() {
  const countries = [
    {
      name: "USA",
      flag: "🇺🇸",
      services: ["Study Abroad", "Tourist Visa", "Business Visa"],
      popular: true,
      image: "https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg"
    },
    {
      name: "UK",
      flag: "🇬🇧", 
      services: ["Study Abroad", "Work Visa", "Tourist Visa"],
      popular: true,
      image: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg"
    },
    {
      name: "Canada",
      flag: "🇨🇦",
      services: ["Study Abroad", "Work Visa", "Immigration"],
      popular: true,
      image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg"
    },
    {
      name: "Australia",
      flag: "🇦🇺",
      services: ["Study Abroad", "Work Visa", "Tourist Visa"],
      popular: true,
      image: "https://images.pexels.com/photos/995765/pexels-photo-995765.jpeg"
    },
    {
      name: "Malaysia",
      flag: "🇲🇾",
      services: ["Study Abroad", "Manpower", "Tourist Visa"],
      popular: true,
      image: "https://images.pexels.com/photos/2031706/pexels-photo-2031706.jpeg"
    },
    {
      name: "UAE",
      flag: "🇦🇪",
      services: ["Manpower", "Business Visa", "Tourist Visa"],
      popular: true,
      image: "https://images.pexels.com/photos/1707823/pexels-photo-1707823.jpeg"
    },
    {
      name: "Saudi Arabia",
      flag: "🇸🇦",
      services: ["Manpower", "Hajj & Umrah", "Work Visa"],
      popular: true,
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776677744/unnamed_uv7jcu.jpg"
    },
    {
      name: "Qatar",
      flag: "🇶🇦",
      services: ["Manpower", "Business Visa", "Work Visa"],
      popular: true,
      image: "https://images.pexels.com/photos/3566139/pexels-photo-3566139.jpeg"
    },
    {
      name: "Japan",
      flag: "🇯🇵",
      services: ["Study Abroad", "Tourist Visa", "Work Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg"
    },
    {
      name: "South Korea",
      flag: "🇰🇷",
      services: ["Study Abroad", "Work Visa", "Tourist Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/237211/pexels-photo-237211.jpeg"
    },
    {
      name: "Thailand",
      flag: "🇹🇭",
      services: ["Tourist Visa", "Tours & Travel", "Business Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg"
    },
    {
      name: "Singapore",
      flag: "🇸🇬",
      services: ["Study Abroad", "Business Visa", "Tourist Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/2182863/pexels-photo-2182863.jpeg"
    },
    {
      name: "Maldives",
      flag: "🇲🇻",
      services: ["Tours & Travel", "Tourist Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg"
    },
    {
      name: "Indonesia",
      flag: "🇮🇩",
      services: ["Tourist Visa", "Tours & Travel", "Business Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg"
    },
    {
      name: "Cambodia",
      flag: "🇰🇭",
      services: ["Tourist Visa", "Business Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/2166650/pexels-photo-2166650.jpeg"
    },
    {
      name: "Algeria",
      flag: "🇩🇿",
      services: ["Business Visa", "Tourist Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/2246476/pexels-photo-2246476.jpeg"
    },
    {
      name: "Oman",
      flag: "🇴🇲",
      services: ["Manpower", "Business Visa", "Tourist Visa"],
      popular: false,
      image: "https://images.pexels.com/photos/3566139/pexels-photo-3566139.jpeg"
    }
  ];

  const popularCountries = countries.filter(country => country.popular);
  const otherCountries = countries.filter(country => !country.popular);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Global Destinations
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Countries We
            <span className="text-blue-600 block">Proudly Serve</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From education hubs to employment opportunities, discover the destinations 
            where we help make your dreams come true.
          </p>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Destinations
            </h2>
            <p className="text-lg text-gray-600">
              Our most sought-after destinations for education, employment, and travel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCountries.map((country, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all overflow-hidden border-0">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={country.image}
                    alt={country.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-4xl">{country.flag}</span>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{country.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {country.services.map((service, serviceIndex) => (
                      <Badge key={serviceIndex} variant="secondary" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                  {/* <Button size="sm" className="w-full group-hover:shadow-md transition-all">
                    Explore Options
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button> */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Other Countries */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Destinations
            </h2>
            <p className="text-lg text-gray-600">
              More countries where we provide specialized services.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {otherCountries.map((country, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all border-0 bg-gray-50">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">{country.flag}</div>
                  <h4 className="font-semibold text-gray-900 mb-2">{country.name}</h4>
                  <div className="space-y-1">
                    {country.services.slice(0, 2).map((service, serviceIndex) => (
                      <Badge key={serviceIndex} variant="outline" className="text-xs block">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Global Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let us help you navigate the path to your international dreams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Consult with Experts
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
              View All Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}