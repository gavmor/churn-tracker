import React from 'react';
import { REFERENCE_TOOLTIPS } from '../constants';
import { DiceRoller } from './DiceRoller';
import { parseText } from '../utils/parser';

interface FormatMechanicsProps {
	text: string;
	isTooltip?: boolean;
}

export const FormatMechanics = ({ text, isTooltip = false }: FormatMechanicsProps) => {
	if (!text) return null;

	const tokens = parseText(text);

	return (
		<>
			{tokens.map((token, index) => {
				const key = `token-${index}`;

				switch (token.type) {
					case 'dice':
						return <DiceRoller key={key} dice={token.text} />;

					case 'mechanic':
						if (isTooltip) {
							return (
								<span
									key={key}
									className="inline-flex items-center px-1.5 py-[1px] mx-0.5 bg-cyan-900/40 text-cyan-300 rounded border border-cyan-800/60 text-[9px] font-bold tracking-wide uppercase align-baseline"
								>
									{token.text}
								</span>
							);
						}
						return (
							<span
								key={key}
								className="inline-flex items-center px-1.5 py-0.5 mx-0.5 bg-cyan-950 text-cyan-300 rounded border border-cyan-800 text-[10px] font-bold tracking-wide uppercase align-baseline shadow-sm shadow-cyan-900/20"
							>
								{token.text}
							</span>
						);

					case 'reference': {
						const matchedRefKey = token.value;
						if (matchedRefKey && REFERENCE_TOOLTIPS[matchedRefKey] && !isTooltip) {
							const idSuffix = token.text.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
							const popoverId = `popover-${index}-${idSuffix}`;
							const anchorName = `--anchor-${index}-${idSuffix}`;

							return (
								<React.Fragment key={key}>
									<button
										popoverTarget={popoverId}
										style={{ anchorName } as any}
										className="underline decoration-dashed decoration-slate-500 text-slate-300 hover:text-cyan-400 transition-colors inline-block cursor-help mx-0.5 border-none bg-transparent p-0 font-medium font-sans align-baseline leading-normal"
									>
										{token.text}
									</button>
									<div
										id={popoverId}
										popover="auto"
										style={{
											positionAnchor: anchorName,
											positionArea: 'top center',
											positionTryFallbacks: 'flip-block',
											margin: '0',
										} as any}
										className="p-3 bg-slate-800 text-slate-200 text-xs leading-relaxed rounded-lg border border-slate-650 shadow-2xl w-72 pointer-events-auto z-50 transition-opacity duration-200"
									>
										<FormatMechanics text={REFERENCE_TOOLTIPS[matchedRefKey] || ""} isTooltip={true} />
										<span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-800 border-b border-r border-slate-650 transform rotate-45"></span>
									</div>
								</React.Fragment>
							);
						}
						return <React.Fragment key={key}>{token.text}</React.Fragment>;
					}

					case 'text':
					default:
						return <React.Fragment key={key}>{token.text}</React.Fragment>;
				}
			})}
		</>
	);
};

