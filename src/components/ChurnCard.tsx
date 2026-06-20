import React from 'react';
import { FormatMechanics } from './FormatMechanics';
import type { ChurnCard as ChurnCardType } from '../constants';

interface ChurnCardProps {
	card: ChurnCardType;
}

export const ChurnCard = ({ card }: ChurnCardProps) => {
	return (
		<div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 shadow-xl w-full max-w-sm flex flex-col gap-4 backdrop-blur-sm transition-all hover:scale-[1.01] hover:border-slate-700">
			<div className="border-b border-slate-800 pb-2 flex justify-between items-baseline">
				<h3 className="text-base font-bold text-slate-100 tracking-wide uppercase">{card.title}</h3>
				<span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest shrink-0">ID #{card.id}</span>
			</div>
			
			<div className="flex flex-col gap-4 text-xs">
				<div className="space-y-1">
					<div className="flex items-center gap-1.5">
						<span className="w-2.5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center shrink-0">
							<span className="w-1 h-1 rounded-full bg-amber-500" />
						</span>
						<span className="font-extrabold text-amber-400 uppercase tracking-wider text-[9px]">Minor Effect (10 PTS)</span>
					</div>
					<p className="text-slate-350 leading-relaxed pl-4">
						<FormatMechanics text={card.minor} />
					</p>
				</div>

				<div className="space-y-1">
					<div className="flex items-center gap-1.5">
						<span className="w-2.5 h-2.5 rounded-full bg-orange-500/20 border border-orange-500/50 flex items-center justify-center shrink-0">
							<span className="w-1 h-1 rounded-full bg-orange-500" />
						</span>
						<span className="font-extrabold text-orange-400 uppercase tracking-wider text-[9px]">Major Effect (20 PTS)</span>
					</div>
					<p className="text-slate-350 leading-relaxed pl-4">
						<FormatMechanics text={card.major} />
					</p>
				</div>

				<div className="space-y-1">
					<div className="flex items-center gap-1.5">
						<span className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center shrink-0">
							<span className="w-1 h-1 rounded-full bg-red-500" />
						</span>
						<span className="font-extrabold text-red-400 uppercase tracking-wider text-[9px]">Epic Effect (30 PTS)</span>
					</div>
					<p className="text-slate-350 leading-relaxed pl-4">
						<FormatMechanics text={card.epic} />
					</p>
				</div>
			</div>
		</div>
	);
};
