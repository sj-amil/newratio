export default function Navbar() {
	return (
		<header className="fixed top-0 left-0 right-0 z-50 animate-fade-in border-b border-gray-800/50">
			<div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between backdrop-blur-sm bg-gray-950/80">
				<div className="flex items-center gap-2">
					<span className="text-sm font-semibold text-gray-50 tracking-tight">
						Ratio
					</span>
				</div>
				<span className="text-xs font-medium text-amber-400 bg-amber-950/40 border border-amber-900/50 px-3 py-1 rounded-full hidden sm:block">
					Private Beta
				</span>
			</div>
		</header>
	);
}
