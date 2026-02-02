import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function GameIntro() {
  const sections = [
    {
      id: 1,
      title: "A destiny born from destruction",
      description: "The once prosperous and beautiful planet, Ingris.",
      image: "https://images.unsplash.com/photo-1755955698853-faa431fe27b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXN0cm95ZWQlMjBwbGFuZXQlMjBhcG9jYWx5cHNlfGVufDF8fHx8MTc3MDAxMzA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Destroyed Planet"
    },
    {
      id: 2,
      title: "Let's take down the Burgas that appeared on Ingris.",
      description: "",
      image: "https://images.unsplash.com/photo-1648615727920-308e0b0d1f8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBhbGllbiUyMGludmFzaW9ufGVufDF8fHx8MTc3MDAxMzA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Alien Invasion"
    },
    {
      id: 3,
      title: "Hope still remains for the shattered humanity.",
      description: "Let's eliminate the Burgas scientific faction.",
      image: "https://images.unsplash.com/photo-1699862160391-1aa177a3baff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwaG9wZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcwMDEzMDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Hope for Humanity"
    }
  ];

  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl text-white tracking-wider mb-4">
            GAME INTRODUCTION
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto"></div>
        </div>

        {/* Story Sections */}
        <div className="space-y-32">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-12 items-center`}
            >
              {/* Image */}
              <div className="flex-1 relative group">
                <div className="overflow-hidden">
                  <ImageWithFallback
                    src={section.image}
                    alt={section.alt}
                    className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                {/* Number Badge */}
                <div className="absolute top-6 left-6 w-16 h-16 bg-cyan-500/20 backdrop-blur-sm border-2 border-cyan-400 flex items-center justify-center">
                  <span className="text-3xl text-cyan-400">{section.id}</span>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 space-y-6">
                <h3 className="text-3xl text-white leading-relaxed">
                  {section.title}
                </h3>
                {section.description && (
                  <p className="text-xl text-gray-400 leading-relaxed">
                    {section.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
