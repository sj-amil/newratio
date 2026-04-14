import { Quote } from "lucide-react";

export default function FounderNote() {
	return (
		<section className="py-20 px-4 bg-gray-950">
			<div className="max-w-2xl mx-auto text-center animate-fade-in-up">
				<div className="flex justify-center mb-6">
					<Quote className="w-8 h-8 text-amber-500/40" strokeWidth={1.5} />
				</div>
				<blockquote className="text-xl sm:text-2xl font-medium text-gray-100 leading-relaxed tracking-tight">
					We're rethinking how businesses transact—starting with trust.
				</blockquote>
				<div className="mt-8 flex items-center justify-center gap-3">
					<div className="w-8 h-[1px] bg-gray-700" />
					<p className="text-sm text-gray-400 font-medium">The Ratio Team</p>
					<div className="w-8 h-[1px] bg-gray-700" />
				</div>
			</div>
		</section>
	);
}
