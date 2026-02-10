import Image from "next/image";
import { ArrowRight, Play, Zap, Shield, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
          alt="Fiber optik texnologiya"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/80 to-gray-900/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-300 font-medium">
                1 Gbps-ə qədər sürət
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Sürətli və Etibarlı{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Fiber Optik
              </span>{" "}
              İnternet
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
              FiberHome ilə yüksək sürətli fiber optik internetin keyfini
              çıxarın. Ev və biznes üçün ən sərfəli tariflərlə fasiləsiz
              internet təcrübəsi yaşayın.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#plans"
                className="inline-flex items-center justify-center gap-2 gradient-primary text-white px-8 py-4 rounded-full text-base font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                Tarifləri Gör
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-white/20 transition-all"
              >
                <Play className="w-5 h-5" />
                Daha Ətraflı
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">1 Gbps</div>
                  <div className="text-sm text-gray-400">Maksimum sürət</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-sm text-gray-400">Etibarlılıq</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-sm text-gray-400">Texniki dəstək</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Floating Card */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-2xl opacity-20" />
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 space-y-6 w-80">
                <div className="text-center">
                  <div className="text-sm text-cyan-300 font-medium mb-1">
                    Ən populyar
                  </div>
                  <div className="text-3xl font-bold text-white">Optimal</div>
                  <div className="text-gray-400 mt-2">100 Mbps sürət</div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    </div>
                    Limitsiz internet
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    </div>
                    Pulsuz Wi-Fi router
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    </div>
                    Pulsuz quraşdırma
                  </div>
                </div>
                <div className="text-center pt-2">
                  <div className="text-4xl font-bold text-white">
                    25{" "}
                    <span className="text-lg font-normal text-gray-400">
                      AZN/ay
                    </span>
                  </div>
                </div>
                <a
                  href="#plans"
                  className="block w-full text-center gradient-primary text-white py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                >
                  İndi Qoşul
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
