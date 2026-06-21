import React, { useState } from 'react';
import { Dices } from 'lucide-react';

/**
 * Pattern 2b: JIT Click2Roll (Just-in-Time Click-to-Roll)
 * 
 * Interactive variable structures like dice notations (e.g. 1d6) are parsed
 * and rendered into executable client-side controls. These controls calculate
 * randomized values and project them inline only upon direct user interaction,
 * preserving clean logs and enabling repeatable on-the-fly execution.
 */

interface DiceRollerProps {
	dice: string; // e.g. "1d6", "3d6"
}

export const DiceRoller = ({ dice }: DiceRollerProps) => {
	const [rollResult, setRollResult] = useState<number | null>(null);
	const [isRolling, setIsRolling] = useState(false);

	const handleRoll = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		
		if (isRolling) return;
		setIsRolling(true);
		
		// Simulate a brief rolling animation for a premium feel
		setTimeout(() => {
			const match = dice.match(/(\d+)d(\d+)/i);
			if (match && match[1] && match[2]) {
				const count = parseInt(match[1], 10);
				const sides = parseInt(match[2], 10);
				let total = 0;
				for (let i = 0; i < count; i++) {
					total += Math.floor(Math.random() * sides) + 1;
				}
				setRollResult(total);
			}
			setIsRolling(false);
		}, 300);
	};

	return (
		<button
			onClick={handleRoll}
			className={`inline-flex items-center gap-1.5 px-1.5 py-0.5 mx-0.5 rounded text-[11px] font-bold font-mono border transition-all active:scale-95 cursor-pointer align-middle ${
				rollResult !== null
					? 'bg-cyan-950/60 border-cyan-800/80 text-cyan-300 shadow-sm shadow-cyan-900/30 hover:bg-cyan-900/50 hover:border-cyan-600'
					: 'bg-slate-800/80 border-slate-700 text-slate-350 hover:bg-slate-750 hover:border-slate-600 hover:text-white'
			}`}
			title={rollResult !== null ? `Rolled: ${rollResult}. Click to re-roll.` : `Click to roll ${dice}`}
		>
			<Dices className={`w-3.5 h-3.5 text-cyan-500 ${isRolling ? 'animate-spin' : ''}`} />
			<span>
				{rollResult !== null ? `${dice} (${rollResult})` : dice}
			</span>
		</button>
	);
};
