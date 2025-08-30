export default function StatsSection() {
  const stats = [
    { number: "1000+", label: "Students Placed Globally", color: "text-blue-600" },
    { number: "20+", label: "Countries We Serve", color: "text-green-600" },
    { number: "500+", label: "Successful Visa Applications", color: "text-purple-600" },
    { number: "15+", label: "Years of Excellence", color: "text-orange-600" },
    { number: "50+", label: "Partner Institutions", color: "text-red-600" },
    { number: "24/7", label: "Customer Support", color: "text-teal-600" }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-700">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Trusted by Thousands Worldwide
        </h2>
        <p className="text-xl text-blue-100 mb-16 max-w-2xl mx-auto">
          Our track record speaks for itself - delivering results that matter.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`text-4xl md:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform ${stat.color}`}>
                {stat.number}
              </div>
              <div className="text-blue-100 font-medium text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}