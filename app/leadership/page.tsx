import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Quote } from 'lucide-react';

export default function LeadershipPage() {
  const leaders = [
    {
      name: "M. Mozammel Hoque",
      position: "Chairman",
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/f_auto,q_auto/mz_yu66vf",
      message: "Welcome to Liven Overseas Ltd., where dreams meet opportunities! At Liven Overseas, we believe that every ambition — whether studying abroad, exploring global careers, or traveling the world — deserves the right guidance and support. Our mission is to make international opportunities accessible, simple, and reliable for everyone. With a passionate team, cutting-edge solutions, and a commitment to excellence, we have helped countless individuals and businesses achieve their global goals. Every success story we create fuels our dedication to innovation, transparency, and world-class service. As we continue to grow, we promise to stay at the forefront of the overseas services industry, connecting people with the world and turning aspirations into reality."
    },
    {
      name: "Muhammad Al Jabir",
      position: "Managing Director",
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776677488/jabir_yyv9bx.jpg",
      message: "At Liven Overseas Ltd., our mission is to turn ambitions into achievements. Every student we guide, every professional we place, and every traveler we assist is at the heart of everything we do. Our dedicated team works tirelessly to provide seamless, reliable, and personalized services, ensuring that every journey abroad — whether for education, work, or travel — is smooth and successful. We embrace innovation, maintain the highest standards, and prioritize our clients' needs to deliver results that matter. Together, we continue to build a bridge between aspirations and global opportunities."
    },
    {
      name: "Moniruzzaman Mithun",
      position: "Vice Chairman",
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776677482/mithun_yjfuau.jpg"
    },
    {
      name: "Md. Sha Alam",
      position: "General Manager",
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776677602/shaalam_ssupf9.jpg"
    },
    {
      name: "Shahinur Islam",
      position: "Assistant General Manager",
      image: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776677531/shinur_no26sx.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Our Leadership
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Meet Our
            <span className="text-blue-600 block">Leadership Team</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experienced professionals dedicated to connecting people with global opportunities 
            and delivering excellence in every service.
          </p>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Chairman's Message */}
          <Card className="mb-12 bg-white shadow-xl border-0">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-1 text-center">
                  <Image 
                    src={leaders[0].image}
                    alt={leaders[0].name}
                    width={192}
                    height={192}
                    className="rounded-full object-cover mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold text-gray-900">{leaders[0].name}</h3>
                  <p className="text-blue-600 font-medium">{leaders[0].position}</p>
                </div>
                <div className="lg:col-span-2">
                  <Quote className="h-8 w-8 text-blue-600 mb-4" />
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">Chairman's Message</h4>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {leaders[0].message}
                  </p>
                  <div className="mt-6 text-right">
                    <p className="font-semibold text-gray-900">{leaders[0].name}</p>
                    <p className="text-blue-600">{leaders[0].position}</p>
                    <p className="text-gray-500 text-sm">Liven Overseas Ltd.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Managing Director's Message */}
          <Card className="mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-xl border-0">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-1 text-center">
                  <Image 
                    src={leaders[1].image}
                    alt={leaders[1].name}
                    width={192}
                    height={192}
                    className="rounded-full object-cover mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold text-gray-900">{leaders[1].name}</h3>
                  <p className="text-blue-600 font-medium">{leaders[1].position}</p>
                </div>
                <div className="lg:col-span-2">
                  <Quote className="h-8 w-8 text-blue-600 mb-4" />
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">Managing Director's Message</h4>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {leaders[1].message}
                  </p>
                  <div className="mt-6 text-right">
                    <p className="font-semibold text-gray-900">{leaders[1].name}</p>
                    <p className="text-blue-600">{leaders[1].position}</p>
                    <p className="text-gray-500 text-sm">Liven Overseas Ltd.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Leadership Team */}
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Leadership Team</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the experienced professionals guiding Liven Overseas Ltd. towards excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {leaders.slice(2).map((leader, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all group border-0 bg-white h-full flex flex-col">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <Image 
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="rounded-full object-cover shadow-lg group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{leader.name}</h4>
                  <p className="text-blue-600 font-medium mt-auto">{leader.position}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}