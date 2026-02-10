import {
  Wifi,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

const quickLinks = [
  { name: "Əsas Səhifə", href: "#hero" },
  { name: "Xidmətlər", href: "#services" },
  { name: "Tariflər", href: "#plans" },
  { name: "Üstünlüklərimiz", href: "#features" },
  { name: "FAQ", href: "#faq" },
];

const services = [
  { name: "Ev İnterneti", href: "#services" },
  { name: "Biznes İnterneti", href: "#services" },
  { name: "IPTV Xidməti", href: "#services" },
  { name: "Texniki Dəstək", href: "#services" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* CTA Banner */}
      <div className="gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Hazırsınız? İndi qoşulun!
              </h3>
              <p className="text-blue-100 mt-2">
                Pulsuz quraşdırma və ilk ay 50% endirim fürsətini qaçırmayın
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="tel:*1234"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-3.5 rounded-full font-semibold hover:shadow-xl transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
                *1234
              </a>
              <a
                href="#plans"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-all"
              >
                Tariflərə Bax
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <a href="#hero" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Wifi className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Fiber<span className="text-cyan-400">Home</span>
              </span>
            </a>
            <p className="text-gray-400 leading-relaxed mb-6">
              Azərbaycanın ən sürətli fiber optik internet provayderi. Ev və
              biznes üçün etibarlı internet həlləri.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Sürətli Keçidlər</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Xidmətlər</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">Əlaqə</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Bakı şəh., Nəsimi ray., Nizami küç. 25
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a
                  href="tel:*1234"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  *1234 / +994 12 345 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a
                  href="mailto:info@fiberhome.az"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  info@fiberhome.az
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span className="text-gray-400">
                  B.e - Şən: 09:00 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} FiberHome. Bütün hüquqlar
              qorunur.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
              >
                Məxfilik Siyasəti
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
              >
                İstifadə Şərtləri
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
