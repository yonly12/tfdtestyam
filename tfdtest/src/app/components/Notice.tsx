import { AlertCircle } from "lucide-react";

export function Notice() {
  const notices = [
    "Note: Listing items for sale is possible regardless of whether you are logged into the game.",
    "The seller's online status is not updated in real-time and may be delayed by approximately 10 minutes.",
    'The "Buy" action can only be performed once every 30 seconds. Repeated attempts may cause inconvenience to the seller.'
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-white tracking-wider mb-4">
            NOTICE
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto"></div>
        </div>

        {/* Notice Box */}
        <div className="bg-gray-900/50 border border-cyan-500/30 backdrop-blur-sm p-8 space-y-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
            <div className="space-y-4 flex-1">
              {notices.map((notice, index) => (
                <p
                  key={index}
                  className="text-gray-300 leading-relaxed"
                >
                  {notice}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-500 text-sm">
          <p>© 2026 THE FIRST DESCENDANT. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
