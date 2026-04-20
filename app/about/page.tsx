import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Target, Heart, Globe } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Excellence",
      description: "Committed to delivering world-class services with uncompromising quality standards."
    },
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Trust",
      description: "Building lasting relationships through transparency, integrity, and ethical practices."
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Customer-First",
      description: "Putting our clients' needs at the center of everything we do."
    },
    {
      icon: <Globe className="h-8 w-8 text-purple-600" />,
      title: "Innovation",
      description: "Embracing cutting-edge solutions to simplify global mobility."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            About Liven Overseas Ltd.
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Connecting Dreams with
            <span className="text-blue-600 block">Global Opportunities</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A dynamic and trusted organization specializing in global education, manpower recruitment, 
            visa assistance, air ticketing, and travel services.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Established with a mission to connect individuals and businesses with international opportunities, 
                we combine expertise, innovation, and a customer-first approach to deliver world-class solutions.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Over the years, we have successfully helped students pursue education abroad, supported businesses 
                with skilled manpower, and enabled travelers to explore the world with ease. Our dedication to 
                quality and integrity has earned us a strong reputation in Bangladesh and beyond.
              </p>
            </div>
            <div className="relative">
              <Image 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg" 
                alt="Global connectivity" 
                fill
                className="rounded-lg shadow-xl object-cover"
              />
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="border-l-4 border-l-blue-600 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be a globally recognized service provider connecting people, education, and 
                  opportunities through excellence, reliability, and innovation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-amber-500 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <ul className="text-gray-600 space-y-2">
                  <li>• Simplify global mobility through seamless and transparent services</li>
                  <li>• Empower students, professionals, and travelers with trustworthy solutions</li>
                  <li>• Maintain international service standards through innovation</li>
                  <li>• Build lasting relationships based on trust, ethics, and mutual growth</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Core Values */}
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide us in delivering exceptional service to our clients worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all group cursor-pointer">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}