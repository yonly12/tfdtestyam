import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1759701547646-acb29362adf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwc2NpLWZpJTIwZ2FtZSUyMGhlcm98ZW58MXx8fHwxNzcwMDEzMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="The First Descendant Hero"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div className="text-center space-y-6">
          {/* Main Title */}
          <h1 className="flex flex-col items-center gap-4">
            <span className="text-white text-2xl tracking-[0.3em] font-light">
              THE FIRST DESCENDANT
            </span>
            <span className="text-[10rem] font-black leading-none tracking-tighter bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(34,211,238,0.6)]">
              TFD
            </span>
          </h1>

          {/* Play Button */}
          <a
            href="https://tfd.nexon.com/ko/main"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-12 px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 text-white tracking-[0.2em] shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:shadow-[0_0_50px_rgba(34,211,238,0.8)] transform hover:scale-105"
          >
            PLAY NOW
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}