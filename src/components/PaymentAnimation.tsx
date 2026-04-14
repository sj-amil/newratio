import { DollarSign, TrendingUp } from "lucide-react";

export default function PaymentAnimation() {
	return (
		<div className="relative w-full h-80 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-gray-900 to-gray-950 border border-gray-800">
			<div className="absolute inset-0 hero-glow" />

			<svg
				className="absolute inset-0 w-full h-full opacity-20"
				preserveAspectRatio="none"
			>
				<defs>
					<linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stopColor="#fbbf24" />
						<stop offset="100%" stopColor="#d97706" />
					</linearGradient>
				</defs>
				<line
					x1="10%"
					y1="80%"
					x2="90%"
					y2="20%"
					stroke="url(#flowGrad)"
					strokeWidth="1"
					opacity="0.3"
				/>
				<line
					x1="15%"
					y1="70%"
					x2="85%"
					y2="30%"
					stroke="url(#flowGrad)"
					strokeWidth="1"
					opacity="0.2"
				/>
			</svg>

			<div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
				<div className="absolute top-1/4 left-1/3 transform -translate-x-1/2">
					<div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center animate-coin-spin shadow-lg shadow-amber-500/50">
						<DollarSign className="w-6 h-6 text-gray-950" strokeWidth={2} />
					</div>
				</div>

				<div className="absolute top-1/4 left-1/3 transform -translate-x-1/2">
					{[0, 1, 2, 3].map((i) => (
						<div
							key={i}
							className="absolute animate-payment-flow"
							style={{ animationDelay: `${i * 0.5}s` }}
						>
							<div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/40 text-xs font-bold text-gray-950">
								$
							</div>
						</div>
					))}
				</div>

				<div className="absolute top-1/4 right-1/3 transform translate-x-1/2">
					<div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/50">
						<TrendingUp className="w-6 h-6 text-gray-950" strokeWidth={2} />
					</div>
				</div>

				<div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 text-center">
					<p className="text-sm font-medium text-gray-300 mb-2">
						We're rethinking how businesses transact—starting with trust.
					</p>
					<div className="flex gap-1 justify-center">
						{[0, 1, 2].map((i) => (
							<div
								key={i}
								className="w-1.5 h-1.5 rounded-full bg-amber-400"
								style={{
									animation: "pulse 1.5s ease-in-out infinite",
									animationDelay: `${i * 0.3}s`,
								}}
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
