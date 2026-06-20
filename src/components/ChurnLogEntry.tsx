import React from 'react';
import { FormatMechanics } from './FormatMechanics';
import { Settings } from 'lucide-react';

export type SeverityType = 'MINOR' | 'MAJOR' | 'EPIC' | 'NONE';

export interface ChurnLogEntryProps {
	time: string;
	level: number;
	severity: SeverityType;
	card: string;
	body: string;
	llmPayload?: any;
	onPrepareLLM?: (payload: any) => void;
}

export const ChurnLogEntry = ({
	time,
	level,
	severity,
	card,
	body,
	llmPayload,
	onPrepareLLM,
}: ChurnLogEntryProps) => {
	const severityColors = {
		MINOR: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
		MAJOR: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
		EPIC: 'bg-red-500/20 text-red-400 border-red-500/30',
		NONE: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
	};

	const borderColors = {
		MINOR: 'border-amber-500/50',
		MAJOR: 'border-orange-500/50',
		EPIC: 'border-red-500/50',
		NONE: 'border-emerald-500/50',
	};

	const severityColorClass = severityColors[severity] || severityColors.NONE;
	const borderColorClass = borderColors[severity] || borderColors.NONE;

	return (
		<div className={`bg-slate-900/40 rounded-lg p-3 text-xs flex flex-col gap-1.5 border-l-2 hover:border-slate-500 group transition-all duration-300 ${borderColorClass}`}>
			<div className="flex justify-between items-center mb-0.5">
				<span className="text-slate-400 font-medium">
					{time} &bull; {level} PTS
				</span>
				<span className={`px-2 py-0.5 rounded border text-[9px] font-extrabold uppercase tracking-wider ${severityColorClass}`}>
					{severity}
				</span>
			</div>
			
			<span className="font-bold text-slate-200 text-sm">{card}</span>
			<p className="text-slate-350 leading-relaxed mt-0.5">
				<FormatMechanics text={body} />
			</p>
			
			{llmPayload && onPrepareLLM && (
				<button
					onClick={() => onPrepareLLM(llmPayload)}
					className="mt-2 text-left text-cyan-500 hover:text-cyan-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1 cursor-pointer"
				>
					<Settings className="w-3 h-3" /> Log LLM Payload
				</button>
			)}
		</div>
	);
};
