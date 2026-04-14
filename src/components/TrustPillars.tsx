import { ShieldCheck, FileText, Zap } from 'lucide-react';

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Secure Escrow Payments',
    description:
      'Funds held in trust until work is verified and conditions are met—so both sides transact with confidence.',
  },
  {
    icon: FileText,
    title: 'Structured Work Agreements',
    description:
      'Clear, enforceable agreements built into every transaction. No ambiguity, no disputes, no delays.',
  },
  {
    icon: Zap,
    title: 'Faster Access to Capital',
    description:
      'Unlock working capital against verified receivables. Move faster without waiting 60 or 90 days to get paid.',
  },
];

export default function TrustPillars() {
  return (
    <section className="py-20 px-4 bg-gray-900/50 border-t border-gray-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 animate-fade-in-up">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-amber-400/70 mb-3">
            The Platform
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-50 tracking-tight">
            Built for the way business actually works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const delays = ['delay-500', 'delay-600', 'delay-700'] as const;
            return (
              <div
                key={pillar.title}
                className={`animate-fade-in-up ${delays[index]} group bg-gradient-to-br from-gray-800/40 to-gray-900/40 rounded-2xl p-7 border border-gray-700/50 hover:border-amber-500/40 hover:bg-gray-800/60 transition-all duration-300`}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center mb-5 group-hover:from-amber-400/30 group-hover:to-orange-500/30 transition-all duration-200">
                  <Icon className="w-5 h-5 text-amber-400" strokeWidth={1.75} />
                </div>
                <h3 className="text-base font-semibold text-gray-50 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
