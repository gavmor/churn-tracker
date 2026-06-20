import { Dices, FileText, Info, Minus, Plus, RotateCcw, Settings, X } from 'lucide-react';
import React, { useState } from 'react';
import { CHURN_CARDS, INTENSITY_BLURBS } from './constants';
import { resolveDiceRolls } from './utils/dice';
import { FormatMechanics } from './components/FormatMechanics';
import { DialProgress } from './components/DialProgress';

export default function App() {
	const [churn, setChurn] = useState(0);
	const [history, setHistory] = useState<any[]>([]);
	const [sceneContext, setSceneContext] = useState("");
	const [showRules, setShowRules] = useState(false);
	const [isRolling, setIsRolling] = useState(false);

	const handlePrepareLLM = (payload: any) => {
		console.log("Ready for LLM Inference:", payload);
	};

	const addToHistory = (level: number, eventSeverity: string, card: any) => {
		let effectBody = "You narrowly escaped the whims of fate this time.";
		let cardTitle = "Mercy of the Void";

		if (eventSeverity !== 'NONE' && card) {
			cardTitle = card.title;
			if (eventSeverity === 'MINOR') effectBody = card.minor;
			if (eventSeverity === 'MAJOR') effectBody = card.major;
			if (eventSeverity === 'EPIC') effectBody = card.epic;
		}

		const resolvedBody = resolveDiceRolls(effectBody);

		setHistory(prev => [{
			id: Date.now() + Math.random(),
			time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
			level: level,
			severity: eventSeverity,
			card: cardTitle,
			body: resolvedBody,
			llmPayload: {
				passage: resolvedBody,
				context: sceneContext,
				intensityBlurb: INTENSITY_BLURBS[eventSeverity] || ""
			}
		}, ...prev].slice(0, 5));
	};

	const triggerMilestone = (level: number) => {
		setIsRolling(true);
		if (level === 30) {
			setTimeout(() => {
				const determinedSeverity = 'EPIC';
				const randomIndex = Math.floor(Math.random() * CHURN_CARDS.length);
				const card = CHURN_CARDS[randomIndex];
				addToHistory(level, determinedSeverity, card);
				setChurn(0);
				setIsRolling(false);
			}, 1500);
		} else {
			setTimeout(() => {
				const roll = Math.floor(Math.random() * 6) + 1;
				let determinedSeverity = 'NONE';
				if (level === 10) {
					if (roll <= 3) determinedSeverity = 'MINOR';
				} else if (level === 20) {
					if (roll <= 3) determinedSeverity = 'MAJOR';
					else determinedSeverity = 'MINOR';
				}
				let card = null;
				if (determinedSeverity !== 'NONE') {
					const randomIndex = Math.floor(Math.random() * CHURN_CARDS.length);
					card = CHURN_CARDS[randomIndex];
				}
				addToHistory(level, determinedSeverity, card);
				setIsRolling(false);
			}, 1500);
		}
	};

	const handleAddChurn = () => {
		if (isRolling || churn >= 30) return;
		const newChurn = churn + 1;
		setChurn(newChurn);
		if (newChurn === 10 || newChurn === 20 || newChurn === 30) triggerMilestone(newChurn);
	};

	const handleSubChurn = () => {
		if (isRolling) return;
		if (churn > 0) setChurn(churn - 1);
	};

	const resetTracker = () => {
		setChurn(0);
		setHistory([]);
	};

	return (
		<div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-900 flex justify-center">
			<div className="w-full max-w-md bg-slate-900 min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
				<header className="bg-slate-950 border-b border-slate-800 p-4 flex justify-between items-center z-10 shadow-md">
					<div className="flex items-center gap-2">
						<Settings className="w-5 h-5 text-cyan-500" />
						<h1 className="text-xl font-bold tracking-wider uppercase text-slate-100">The Churn</h1>
					</div>
					<button onClick={() => setShowRules(true)} className="p-2 rounded-full hover:bg-slate-800 transition-colors text-slate-400 hover:text-cyan-400">
						<Info className="w-6 h-6" />
					</button>
				</header>
				<main className="flex-1 flex flex-col items-center py-6 px-4 relative z-0">
					<div className="text-center mb-2">
						<h2 className="text-sm text-slate-400 uppercase tracking-widest font-semibold">Current Tension</h2>
					</div>
					<DialProgress churn={churn} />
					<div className="w-full px-8 mb-6">
						<label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
							<FileText className="w-4 h-4" /> Scene Context
						</label>
						<textarea
							className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-300 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none custom-scrollbar"
							rows={2}
							placeholder="What are the characters doing right now?"
							value={sceneContext}
							onChange={(e) => setSceneContext(e.target.value)}
						/>
					</div>
					<div className="flex justify-center items-center gap-6 mb-10 w-full px-8">
						<button onClick={handleSubChurn} disabled={isRolling} className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg ${isRolling ? 'bg-slate-800/50 border-slate-800 text-slate-600 cursor-not-allowed' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white active:scale-95'}`}>
							<Minus className="w-8 h-8" />
						</button>
						<button onClick={handleAddChurn} disabled={isRolling} className={`flex-1 h-20 rounded-2xl flex flex-col items-center justify-center transition-all shadow-lg border ${isRolling ? 'bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed shadow-none' : 'bg-gradient-to-br from-cyan-600 to-blue-800 text-white active:scale-95 shadow-cyan-900/50 border-cyan-400/30'}`}>
							<Plus className="w-8 h-8 mb-1" />
							<span className="text-xs font-bold uppercase tracking-wider">Add Point</span>
						</button>
					</div>
					{(history.length > 0 || isRolling) && (
						<div className="w-full mt-auto">
							<h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-1">Session Log</h3>
							<div className="space-y-3">
								{isRolling && (
									<div className="bg-slate-800/30 rounded-lg p-4 flex items-center gap-3 border-l-2 border-cyan-500/50 animate-pulse">
										<Dices className="w-6 h-6 text-cyan-500 animate-spin" />
										<div className="flex flex-col">
											<span className="text-slate-300 text-sm font-bold tracking-wider">Consulting the Void...</span>
										</div>
									</div>
								)}
								{history.map((entry) => (
									<div key={entry.id} className="bg-slate-800/30 rounded-lg p-3 text-xs flex flex-col gap-1.5 border-l-2 border-slate-600 group">
										<div className="flex justify-between items-center mb-1">
											<span className="text-slate-400 font-medium">{entry.time} &bull; {entry.level} PTS</span>
											<span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${entry.severity === 'MINOR' ? 'bg-amber-500/20 text-amber-400' : entry.severity === 'MAJOR' ? 'bg-orange-500/20 text-orange-400' : entry.severity === 'EPIC' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
												{entry.severity}
											</span>
										</div>
										<span className="font-bold text-slate-200 text-sm">{entry.card}</span>
										<p className="text-slate-400 leading-relaxed mt-0.5"><FormatMechanics text={entry.body} /></p>
										<button onClick={() => handlePrepareLLM(entry.llmPayload)} className="mt-2 text-left text-cyan-500 hover:text-cyan-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
											<Settings className="w-3 h-3" /> Log LLM Payload
										</button>
									</div>
								))}
							</div>
						</div>
					)}
					<button onClick={resetTracker} className="mt-6 flex items-center gap-2 text-slate-500 hover:text-slate-300 text-sm transition-colors">
						<RotateCcw className="w-4 h-4" /> Reset Tracker
					</button>
				</main>
				<div className={`absolute inset-0 bg-slate-900 z-40 transition-transform duration-300 ease-in-out transform flex flex-col ${showRules ? 'translate-y-0' : 'translate-y-full'}`}>
					<header className="bg-slate-950 border-b border-slate-800 p-4 flex justify-between items-center shadow-md shrink-0">
						<h2 className="text-lg font-bold text-slate-100 uppercase tracking-wider">Rules Reference</h2>
						<button onClick={() => setShowRules(false)} className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white">
							<X className="w-6 h-6" />
						</button>
					</header>
					<div className="flex-1 overflow-y-auto p-6 space-y-8 text-slate-300 custom-scrollbar pb-20">
						<section>
							<h3 className="text-cyan-400 font-bold uppercase tracking-widest text-sm mb-3">Generation</h3>
							<ul className="list-disc pl-5 space-y-2 text-sm">
								<li>Drama Die of 6 on ability test.</li>
								<li>Spending 4+ stunt points.</li>
								<li>Overcoming encounter/hazard.</li>
								<li>Spending Fortune.</li>
								<li>Completing scene/section.</li>
							</ul>
						</section>
						<section>
							<h3 className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-3">Milestones</h3>
							<div className="space-y-4 text-sm">
								<div className="bg-slate-800/50 p-3 rounded border border-slate-700"><span className="font-bold text-amber-500">10 PTS</span> Roll 1d6 (1-3 Minor).</div>
								<div className="bg-slate-800/50 p-3 rounded border border-slate-700"><span className="font-bold text-orange-500">20 PTS</span> Roll 1d6 (1-3 Major, 4-6 Minor).</div>
								<div className="bg-slate-800/50 p-3 rounded border border-red-900/50"><span className="font-bold text-red-500">30 PTS</span> Epic (Resets to 0).</div>
							</div>
						</section>
					</div>
				</div>
				<style dangerouslySetInnerHTML={{ __html: `.custom-scrollbar::-webkit-scrollbar { width: 6px; } .custom-scrollbar::-webkit-scrollbar-track { background: #0f172a; } .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; } .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }` }} />
			</div>
		</div>
	);
}
