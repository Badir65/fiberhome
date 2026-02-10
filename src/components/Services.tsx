import Image from "next/image";
import { Wifi, Building2, Tv, Headphones } from "lucide-react";

const services = [
  {
    icon: Wifi,
    title: "Ev İnterneti",
    description:
      "Ailəniz üçün yüksək sürətli fiber optik internet. Film izləyin, oyun oynayın, video zəng edin - heç bir fasilə olmadan.",
    image:
      "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?q=80&w=600&auto=format&fit=crop",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Building2,
    title: "Biznes İnterneti",
    description:
      "Biznesiniz üçün xüsusi həllər. Statik IP, yüksək sürət və 99.9% uptime zəmanəti ilə işinizi dayanmadan davam etdirin.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: Tv,
    title: "IPTV Xidməti",
    description:
      "200+ kanal, HD keyfiyyət və geri sarma funksiyası ilə televiziya təcrübənizi yeni səviyyəyə qaldırın.",
    image:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=600&auto=format&fit=crop",
    color: "from-violet-500 to-violet-600",
  },
  {
    icon: Headphones,
    title: "Texniki Dəstək",
    description:
      "7/24 texniki dəstək komandamız hər zaman sizin xidmətinizdədir. Zəng edin, biz həll edək.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=600&auto=format&fit=crop",
    color: "from-emerald-500 to-emerald-600",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm text-blue-600 font-medium">
              Xidmətlərimiz
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Sizin üçün ən yaxşı{" "}
            <span className="gradient-text">internet həlləri</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Eviniz və biznesiniz üçün ehtiyaclarınıza uyğun geniş xidmət
            çeşidimizi kəşf edin
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-md">
                    <service.icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {service.description}
                </p>
                <a
                  href="#plans"
                  className="inline-flex items-center gap-1 text-blue-600 font-medium mt-4 hover:gap-2 transition-all"
                >
                  Ətraflı bax →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
