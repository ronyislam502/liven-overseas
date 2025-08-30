import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Heart, Users, Globe } from 'lucide-react';

export default function AboutSection() {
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
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
              About Liven Overseas Ltd.
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Connecting People with Global Opportunities
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              A dynamic and trusted organization specializing in global education, manpower recruitment, 
              visa assistance, air ticketing, and travel services.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Over the years, we have successfully helped students pursue education abroad, supported 
              businesses with skilled manpower, and enabled travelers to explore the world with ease. 
              Our dedication to quality and integrity has earned us a strong reputation in Bangladesh and beyond.
            </p>
          </div>
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg" 
              alt="Global connectivity" 
              className="rounded-lg shadow-xl w-full h-96 object-cover"
            />
          </div>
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
            <Card key={index} className="text-center hover:shadow-lg transition-all group cursor-pointer border-0 bg-gray-50">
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
  );
}