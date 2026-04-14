import { Layers } from "lucide-react";

export default function Footer() {
	return (
		<footer className="border-t border-gray-800 bg-gray-950">
			<div className="max-w-5xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-2">
					<div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
						<Layers className="w-3.5 h-3.5 text-gray-950" strokeWidth={2} />
					</div>
					<span className="text-sm font-semibold text-gray-50 tracking-tight">
						Ratio
					</span>
				</div>

				<a
					href="mailto:hello@trustlayer.co"
					className="text-sm text-gray-400 hover:text-amber-400 transition-colors duration-150"
				>
					hello@trustlayer.co
				</a>

				<p className="text-xs text-gray-500">
					&copy; {new Date().getFullYear()} Trustlayer. All rights reserved.
				</p>
			</div>
		</footer>
	);
}
