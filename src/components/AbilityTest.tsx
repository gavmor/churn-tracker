import React from 'react';

export type TestType = 'Basic' | 'Opposed' | 'Advanced' | 'Challenge';

export interface AbilityTestProps {
	testType: TestType;
	tn?: number | null;
	ability?: string | null;
	focus?: string | string[] | null;
	focusRequired?: boolean;
	successThreshold?: number | null; // ST
	timeIncrement?: string | null;
	consequences?: {
		minor?: string;
		moderate?: string;
		major?: string;
	} | null;
}

export const AbilityTest = ({
	testType,
	tn,
	ability,
	focus,
	focusRequired = false,
	successThreshold,
	timeIncrement,
	consequences,
}: AbilityTestProps) => {
	// Color themes based on test type
	const themes = {
		Basic: {
			border: 'border-cyan-500/30',
			bg: 'bg-cyan-950/10',
			text: 'text-cyan-400',
			badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
		},
		Opposed: {
			border: 'border-emerald-500/30',
			bg: 'bg-emerald-950/10',
			text: 'text-emerald-400',
			badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
		},
		Advanced: {
			border: 'border-amber-500/30',
			bg: 'bg-amber-950/10',
			text: 'text-amber-400',
			badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
		},
		Challenge: {
			border: 'border-red-500/30',
			bg: 'bg-red-950/10',
			text: 'text-red-400',
			badge: 'bg-red-500/10 text-red-400 border-red-500/20',
		},
	};

	const theme = themes[testType] || themes.Basic;

	// Format focus string
	let formattedFocus = '';
	if (focus) {
		const focusStr = Array.isArray(focus) ? focus.join(' or ') : focus;
		formattedFocus = focusRequired ? `${focusStr} required` : focusStr;
	}

	const isGMsChoice = !ability && !tn;

	return (
		<div className={`p-4 rounded-xl border ${theme.border} ${theme.bg} backdrop-blur-sm shadow-lg max-w-sm w-full flex flex-col gap-3 transition-all hover:scale-[1.01]`}>
			{/* Header */}
			<div className="flex justify-between items-center">
				<span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${theme.badge}`}>
					{testType} Test
				</span>
				{(successThreshold || timeIncrement) && (
					<span className="text-[10px] text-slate-400 font-semibold tracking-wider">
						{[
							successThreshold ? `ST ${successThreshold}` : null,
							timeIncrement ? `${timeIncrement}` : null,
						]
							.filter(Boolean)
							.join(', ')}
					</span>
				)}
			</div>

			{/* Main content */}
			<div className="flex flex-col gap-1.5">
				{isGMsChoice ? (
					<div className="space-y-1">
						<h4 className="text-slate-200 font-bold text-sm">Game Master's Choice</h4>
						<p className="text-xs text-slate-400 leading-relaxed">
							The GM chooses the appropriate Ability and Focus for this challenge.
						</p>
					</div>
				) : (
					<div className="space-y-1">
						<div className="text-sm font-semibold text-slate-200 flex items-baseline gap-1.5 flex-wrap">
							{tn && (
								<span className={`text-base font-bold ${theme.text}`}>
									TN {tn}
								</span>
							)}
							<span>{ability}</span>
							{formattedFocus && (
								<span className="text-slate-400 font-normal text-xs bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
									({formattedFocus})
								</span>
							)}
						</div>
					</div>
				)}
			</div>

			{/* Consequences for Challenge tests */}
			{testType === 'Challenge' && consequences && (
				<div className="mt-2 pt-3 border-t border-slate-800 flex flex-col gap-2">
					<h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
						Consequences
					</h5>
					<div className="flex flex-col gap-2.5">
						{consequences.minor && (
							<div className="flex gap-2 text-xs leading-normal">
								<span className="text-amber-500 font-bold uppercase text-[9px] bg-amber-500/10 px-1.5 py-0.5 rounded h-fit shrink-0 border border-amber-500/20">
									Minor
								</span>
								<p className="text-slate-300">{consequences.minor}</p>
							</div>
						)}
						{consequences.moderate && (
							<div className="flex gap-2 text-xs leading-normal">
								<span className="text-orange-500 font-bold uppercase text-[9px] bg-orange-500/10 px-1.5 py-0.5 rounded h-fit shrink-0 border border-orange-500/20">
									Mod
								</span>
								<p className="text-slate-300">{consequences.moderate}</p>
							</div>
						)}
						{consequences.major && (
							<div className="flex gap-2 text-xs leading-normal">
								<span className="text-red-500 font-bold uppercase text-[9px] bg-red-500/10 px-1.5 py-0.5 rounded h-fit shrink-0 border border-red-500/20">
									Major
								</span>
								<p className="text-slate-300">{consequences.major}</p>
							</div>
						)}
					</div>
				</div>
			)}
		</div>
	);
};
