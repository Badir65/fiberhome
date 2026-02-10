import Image from "next/image";
import {
  Zap,
  Shield,
  HeadphonesIcon,
  MapPin,
  Award,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Ultra Sürət",
    description:
      "1 Gbps-ə qədər yükləmə sürəti ilə hər şey bir göz qırpımında.",
  },
  {
    icon: Shield,
    title: "Etibarlı Bağlantı",
    description:
      "99.9% uptime zəmanəti ilə internetiniz heç vaxt kəsilmir.",
  },
  {
    icon: HeadphonesIcon,
    title: "7/24 Dəstək",
    description:
      "Peşəkar texniki komandamız gecə-gündüz sizin xidmətinizdədir.",
  },
  {
    icon: MapPin,
    title: "Geniş Əhatə",
    description:
      "Bakı, Sumqayıt, Gəncə və digər böyük şəhərlərdə xidmət göstəririk.",
  },
  {
    icon: Award,
    title: "Keyfiyyət Zəmanəti",
    description:
      "Beynəlxalq standartlara uyğun avadanlıq və xidmət keyfiyyəti.",
  },
  {
    icon: Rocket,
    title: "Sürətli Quraşdırma",
    description:
      "Müraciət etdikdən sonra 24 saat ərzində quraşdırma tamamlanır.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop"
                alt="Fiber optik kabel infrastrukturu"
                width={800}
                height={600}
                className="object-cover w-full h-[500px] rounded-2xl"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">10+</div>
                  <div className="text-sm text-gray-500">İllik təcrübə</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Features */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-sm text-blue-600 font-medium">
                Niyə Biz?
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              FiberHome-u seçmək üçün{" "}
              <span className="gradient-text">6 səbəb</span>
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              Müştərilərimizin məmnuniyyəti bizim əsas prioritetimizdir
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
