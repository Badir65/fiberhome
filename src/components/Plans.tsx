"use client";

import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Start",
    speed: "50 Mbps",
    price: 15,
    description: "Tək istifadəçilər üçün ideal",
    features: [
      "50 Mbps yükləmə sürəti",
      "Limitsiz internet",
      "Pulsuz Wi-Fi router",
      "Pulsuz quraşdırma",
      "Texniki dəstək",
    ],
    popular: false,
    color: "border-gray-200 hover:border-blue-200",
    buttonStyle: "bg-gray-900 hover:bg-gray-800 text-white",
  },
  {
    name: "Optimal",
    speed: "100 Mbps",
    price: 25,
    description: "Ailələr üçün ən yaxşı seçim",
    features: [
      "100 Mbps yükləmə sürəti",
      "Limitsiz internet",
      "Pulsuz Wi-Fi 6 router",
      "Pulsuz quraşdırma",
      "Prioritet texniki dəstək",
      "IPTV 50+ kanal",
    ],
    popular: true,
    color: "border-blue-500 shadow-xl shadow-blue-500/10",
    buttonStyle: "gradient-primary text-white hover:shadow-lg hover:shadow-blue-500/25",
  },
  {
    name: "Premium",
    speed: "500 Mbps",
    price: 45,
    description: "Maksimum performans istəyənlər üçün",
    features: [
      "500 Mbps yükləmə sürəti",
      "Limitsiz internet",
      "Pulsuz Wi-Fi 6E router",
      "Pulsuz quraşdırma",
      "VIP texniki dəstək",
      "IPTV 200+ kanal (HD)",
      "Statik IP ünvan",
    ],
    popular: false,
    color: "border-gray-200 hover:border-blue-200",
    buttonStyle: "bg-gray-900 hover:bg-gray-800 text-white",
  },
];

export default function Plans() {
  return (
    <section id="plans" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm text-blue-600 font-medium">
              Tarif Planları
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Sizə uyğun{" "}
            <span className="gradient-text">tarifi seçin</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Bütün tariflərə limitsiz internet, pulsuz quraşdırma və texniki
            dəstək daxildir
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl border-2 p-8 transition-all duration-300 flex flex-col ${plan.color}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 gradient-primary text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                    <Star className="w-4 h-4 fill-current" />
                    Ən Populyar
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 ml-1">AZN/ay</span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                  {plan.speed}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 rounded-full font-semibold transition-all hover:-translate-y-0.5 ${plan.buttonStyle}`}
              >
                Qoşul
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-gray-400 text-sm mt-8">
          Bütün qiymətlərə ƏDV daxildir. Müqavilə müddəti minimum 12 aydır.
        </p>
      </div>
    </section>
  );
}
