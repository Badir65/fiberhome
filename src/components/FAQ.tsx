"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "FiberHome xidmətinə qoşulmaq üçün nə etməliyəm?",
    answer:
      "Qoşulmaq üçün veb saytımızdan və ya *1234 nömrəsinə zəng edərək müraciət edə bilərsiniz. Müraciətiniz qeydə alındıqdan sonra 24 saat ərzində texniki komandamız sizinlə əlaqə saxlayacaq və quraşdırma vaxtını razılaşdıracaq.",
  },
  {
    question: "Quraşdırma pulsuzdu?",
    answer:
      "Bəli, bütün tarif planlarımıza standart quraşdırma pulsuz daxildir. Bu, fiber optik kabelin çəkilməsi, ONT cihazının quraşdırılması və Wi-Fi routerin konfiqurasiyasını əhatə edir.",
  },
  {
    question: "İnternet sürəti nə qədər olacaq?",
    answer:
      "Seçdiyiniz tarif planından asılı olaraq 50 Mbps-dən 500 Mbps-ə qədər sürət təmin edirik. Fiber optik texnologiya sayəsində reklam edilən sürətin 95%-ə yaxın hissəsini real istifadədə alacaqsınız.",
  },
  {
    question: "Müqavilə müddəti nə qədərdir?",
    answer:
      "Minimum müqavilə müddəti 12 aydır. Müqavilə müddəti bitdikdən sonra istənilən vaxt xidmətdən imtina edə bilərsiniz. Erkən ləğv etmə halında quraşdırma haqqı tutulacaq.",
  },
  {
    question: "Texniki problem yaşasam nə etməliyəm?",
    answer:
      "7/24 texniki dəstək xəttimiz *1234 nömrəsi ilə əlaqə saxlaya bilərsiniz. Həmçinin veb saytımızdakı onlayn çat vasitəsilə və ya info@fiberhome.az e-poçt ünvanına yazaraq müraciət edə bilərsiniz.",
  },
  {
    question: "Wi-Fi router dəyişdirilə bilərmi?",
    answer:
      "Bəli, istəsəniz öz routerinizi istifadə edə bilərsiniz. Lakin biz təqdim etdiyimiz routerlər şəbəkəmiz üçün optimallaşdırılıb və ən yaxşı performansı təmin edir. Premium tarifə keçid etsəniz, Wi-Fi 6E router pulsuz verilir.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 pt-0 lg:py-32 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm text-blue-600 font-medium">FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Tez-tez verilən{" "}
            <span className="gradient-text">suallar</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Ən çox soruşulan sualların cavablarını burada tapa bilərsiniz
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden transition-shadow hover:shadow-md"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 -mt-2">
                  <p className="text-gray-500 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
