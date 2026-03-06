import React from 'react';
import { Video, Smartphone, Wrench, Users, Gift, Award } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: Video,
      title: "📺 Schritt-für-Schritt Video-Tutorials",
      description: "Lernen Sie, wie Sie Amigurumi-Babyschuhe häkeln, auch wenn Sie noch gar keine Erfahrung haben."
    },
    {
      icon: Smartphone,
      title: "📱 Sofortiger Zugriff + Handy-App",
      description: "Lernen Sie, wo und wann Sie wollen."
    },
    {
      icon: Wrench,
      title: "🧶 Einfache Materialien",
      description: "Sie benötigen nur einfache Dinge — Garn, Nadel und Füllmaterial."
    },
    {
      icon: Users,
      title: "💡 Perfekt für Anfänger",
      description: "Sie müssen nicht häkeln können. Ideal für jedes Alter, ganz einfach zu erlernen."
    },
    {
      icon: Gift,
      title: "🎁 4 exklusive Boni",
      description: "Lieferantenliste, Preisgestaltung, wie man großartige Fotos macht und wie man alles schick verpackt."
    },
    {
      icon: Award,
      title: "👶 Häkeltechniken",
      description: "Lernen Sie, wie Sie Amigurumi-Babyschuhe mit feinen Details wie ein Profi herstellen."
    }
  ];

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <h3 className="text-3xl md:text-4xl font-black text-center text-gray-800 mb-10 leading-tight">
          Zusammenfassung von allem, was Sie erhalten
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {benefit.title}
                </h4>

                <p className="text-gray-600 leading-relaxed text-center">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;