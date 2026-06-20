import React from 'react';
import { REFERENCE_TOOLTIPS } from '../constants';

interface FormatMechanicsProps {
	text: string;
	isTooltip?: boolean;
}

export const FormatMechanics = ({ text, isTooltip = false }: FormatMechanicsProps) => {
	if (!text) return null;
	const mechanicRegex = /((?:(?:basic|advanced)\s+)?TN\s*\d+(?:\s+[a-z]+(?:\s+\([^)]+\))?)?(?:\s+(?:advanced|basic))?\s+(?:test|check)s?(?:\s*(?:\(threshold\s*\d+\)|with\s+a\s+success\s+threshold\s+of\s+\d+))?|\b(?:accuracy|communication|constitution|dexterity|dex|fighting|intelligence|int|perception|per|strength|str|willpower|will|income|ability)\b(?:\s+\([^)]+\))?\s+(?:test|check)s?|TN\s*by\s*\+\d+|\+\d+\s+to\s+the\s+TN|(?:\bchallenge\s+test\s+with\s+a\s+)?(?:ST|success\s+threshold)\s*of\s*\d+|\bTN\s*\d+\b|[-+]\d+\s*relationship|\+?\d+\s*fortune\b(?:\s*points)?|\d+\s*less\s*sp|\b\d+\s*(?:dmg|damage)\b)/gi;
	const refRegex = /(\(see Exposure, page 205\)|\(see Suffocation, page 206\)|\(see Vacuum, page 207; or Explosive Decompression, page 44 in Ships of the Expanse\))/gi;

	if (isTooltip) {
		const mechParts = text.split(mechanicRegex);
		return (
			<>
				{mechParts.map((mechPart, j) => {
					if (!mechPart) return null;
					if (mechPart.match(mechanicRegex)) {
						return (
							<span key={`tt-mech-${j}`} className="inline-flex items-center px-1.5 py-[1px] mx-0.5 bg-cyan-900/40 text-cyan-300 rounded border border-cyan-800/60 text-[9px] font-bold tracking-wide uppercase align-baseline">
								{mechPart}
							</span>
						);
					}
					return <span key={`tt-plain-${j}`}>{mechPart}</span>;
				})}
			</>
		);
	}

	const refParts = text.split(refRegex);
	return (
		<>
			{refParts.map((refPart, i) => {
				if (!refPart) return null;
				const matchedRefKey = Object.keys(REFERENCE_TOOLTIPS).find(k => k.toLowerCase() === refPart.toLowerCase());
				if (matchedRefKey) {
					return (
						<span key={`ref-${i}`} className="relative inline-block group/tooltip cursor-help mx-0.5 z-10">
							<span className="underline decoration-dashed decoration-slate-500 text-slate-300 hover:text-cyan-400 transition-colors">
								{refPart}
							</span>
							<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-800 text-slate-200 text-xs leading-relaxed rounded-lg border border-slate-600 shadow-2xl opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-50">
								<FormatMechanics text={REFERENCE_TOOLTIPS[matchedRefKey] || ""} isTooltip={true} />
								<span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-800 border-b border-r border-slate-600 transform rotate-45"></span>
							</span>
						</span>
					);
				}
				const mechParts = refPart.split(mechanicRegex);
				return (
					<React.Fragment key={`text-${i}`}>
						{mechParts.map((mechPart, j) => {
							if (!mechPart) return null;
							if (mechPart.match(mechanicRegex)) {
								return (
									<span key={`mech-${i}-${j}`} className="inline-flex items-center px-1.5 py-0.5 mx-0.5 bg-cyan-950 text-cyan-300 rounded border border-cyan-800 text-[10px] font-bold tracking-wide uppercase align-baseline shadow-sm shadow-cyan-900/20">
										{mechPart}
									</span>
								);
							}
							return <React.Fragment key={`plain-${i}-${j}`}>{mechPart}</React.Fragment>;
						})}
					</React.Fragment>
				);
			})}
		</>
	);
};
