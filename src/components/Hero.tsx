import PaymentAnimation from "./PaymentAnimation";

export default function Hero() {
	return (
		<section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-20 hero-glow overflow-hidden">
			<div className="max-w-4xl w-full mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					<div className="space-y-8">
						<div className="animate-fade-in-up">
							<span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 bg-amber-950/40 border border-amber-900/50 px-4 py-1.5 rounded-full mb-6">
								Coming Soon
							</span>
						</div>

						<h1 className="animate-fade-in-up delay-100 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] space-y-2">
							<div>Secure Every</div>
							<span className="gradient-text block">Payment</span>
						</h1>

						<p className="animate-fade-in-up delay-200 text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl font-light">
							We're building the infrastructure for secure transactions,
							guaranteed payments, and trusted business relationships.
						</p>
					</div>

					<div className="animate-fade-in-up delay-300">
						<PaymentAnimation />
					</div>
				</div>
			</div>
		</section>
	);
}
