import { Dices, FileText, Info, Minus, Plus, RotateCcw, Settings, X } from 'lucide-react';
import React, { useState } from 'react';

// --- DATABASE ---
const CHURN_CARDS = [
	{
		id: 1,
		title: "Environmental Breach",
		minor: "It's cold outside! A damaged environmental system, or fissure, causes a leak exposing anyone in the area to freezing temperatures (see Exposure, page 205). Make a Basic TN 13 Intelligence (Engineering) test to repair the leak.",
		major: "A hull breach or environmental system critically failing causes atmosphere venting, causing anyone in the area to suffocate (see Suffocation, page 206). Make a Basic TN 15 Intelligence (Engineering) test to repair the system/breach.",
		epic: "Explosive decompression (see Vacuum, page 207; or Explosive Decompression, page 44 in Ships of the Expanse)."
	},
	{
		id: 2,
		title: "Lucky Break",
		minor: "Fate has mercy on the PCs. They find a helpful ally appears to assist in their current situation.",
		major: "The PCs are in the zone. Stunts will cost 1 less SP for the remainder of this or the next encounter.",
		epic: "Luck is on the PC's side. The entire party replenishes up to 30 Fortune collectively. PCs decide amongst themselves how it's distributed."
	},
	{
		id: 3,
		title: "Something Explodes",
		minor: "PCs within 2 meters make a Basic TN 11 Dexterity test or take 2d6 damage.",
		major: "PCs within 4 meters from the explosion in any direction make a Basic TN 13 Dexterity test or take 3d6 damage.",
		epic: "PCs within 4 meters from the explosion in any direction make a Basic TN 15 Dexterity test or take 4d6 damage."
	},
	{
		id: 4,
		title: "Stress Test",
		minor: "The pressure is on! The PC who triggered this churn's next test will be with a +3 to the TN.",
		major: "A new problem appears as a result of a PC's choices, triggering a challenge test with a success threshold of 15.",
		epic: "A new, seemingly insurmountable, problem arises from a PC's past choices OR the current situation gets exponentially worse, becoming life threatening. PCs must make a collective sacrifice to survive it."
	},
	{
		id: 5,
		title: "Misfire/Malfunction",
		minor: "A device malfunctions just as the players need it (ammo jams on a gun, Hand Terminal stops working, etc).",
		major: "A device the PCs need breaks, requiring repair.",
		epic: "A device the PCs need breaks in a way that is irreparable, and will need to be replaced (this can be something critical to the ship, like the Epstein Drive)."
	},
	{
		id: 6,
		title: "Raise the Stakes",
		minor: "A small complication arises with the PC's current situation. Increase the next TN by +2.",
		major: "A significant complication arises with the PC's current situation. Increase the next TN by +3.",
		epic: "Turns out, the PCs bit off more than they can chew! Increase the next TN by +5."
	},
	{
		id: 7,
		title: "Trust Issues",
		minor: "An Ally NPC questions your PCs motives. The party loses -1 Relationship with this NPC.",
		major: "An Ally NPC has second thoughts about working with the party and pulls away from the group. The party loses -2 Relationship with this NPC.",
		epic: "An Ally NPC is revealed to secretly be working against the party. The GM can reveal this when they feel it's most effective."
	},
	{
		id: 8,
		title: "Do I Know You?",
		minor: "A curious NPC intrudes upon the situation, (allegedly) mistaking the next PC to act for an old acquaintance or ally. This complicates the current situation, increasing the TN by +2 for any other action until having dealt with the curious NPC.",
		major: "A NPC intrudes upon the situation, mistaking the next PC to act for an old adversary. This complicates the situation, disfavourably shifting the attitude of any other NPCs two steps until or unless the situation with the intruding NPC has been or can be resolved.",
		epic: "A NPC interacting with the players infers a secret the group keeps, that may have disastrous consequences if spread."
	},
	{
		id: 9,
		title: "Is That Like, Even Legal?",
		minor: "A nosy NPC intrudes upon the PCs, following and questioning the PCs, potentially making a scene or generating unwanted attention. A Basic TN 13 test using an appropriate ability and focus may resolve the situation.",
		major: "A prying NPC intrudes upon the PCs, making accusation or otherwise making a scene, gaining unwanted attention. A Basic TN 17 test using an appropriate ability and focus may resolve the situation.",
		epic: "An eavesdropping NPC has contacted security/trouble/new antagonists, who arrive assuming the PCs are criminals/working for their enemies. The PCs must deal with the resulting situation, and potential new enemy faction."
	},
	{
		id: 10,
		title: "Doors and Corners",
		minor: "Adversaries equal to party size appear OR current adversaries gain +5 Fortune Points.",
		major: "Adversaries equal to party size appear with big guns. Adversaries gain grenades/grenade launchers (range 100/150 meters) OR they gain +10 Fortune Points.",
		epic: "An adversary appears wearing power armour OR reinforcements equal to thrice the party size arrives on the scene."
	},
	{
		id: 11,
		title: "The Details, Are Not The Details",
		minor: "An additional piece of information or ability test is needed to overcome an obstacle.",
		major: "Enemies set trap for the party. PCs are ambushed by enemies equal to party size OR must roll to avoid a 3d6 damage hazard.",
		epic: "It comes to light that the authorities are after the PCs. They have been framed for a crime they didn't commit."
	},
	{
		id: 12,
		title: "Hold Your Breath",
		minor: "A small air leak happens wherever the PCs are (station, compartment, vac suit etc) and everyone in the area can evacuate calmly (or seal the leak in the suit).",
		major: "A severe air leak happens. PCs can attempt a Basic TN 15 Intelligence (Engineering) test to repair the venting atmosphere. Failing that, they must escape, potentially triggering a challenge test with a success threshold of 10 using Dexterity (Acrobatics) or Strength (Might). If trapped, they face extreme cold (see Exposure, page 205) and eventual lack of oxygen (see Suffocation, page 206).",
		epic: "A critical air leak happens, structurally compromising a compartment or one of the PCs' vac suits. Any emergency repairs will be insufficient (inform your players). The place must be evacuated immediately or a piece must be substituted on the vac suit in 1d6 minutes. After that, see Suffocation, page 206."
	}
];

const INTENSITY_BLURBS: Record<string, string> = {
	MINOR: "A Minor Effect occurs (such as a new hazard or a minor setback).",
	MAJOR: "A Major Effect occurs (such as upgrading a threat or alerting opposing forces).",
	EPIC: "An Epic Effect occurs automatically without needing a die roll. This represents things going from bad to really bad, such as a deadly new adversary entering the plot or a trusted NPC turning hostile.",
	NONE: "No effect occurs. The characters safely bypass the tension milestone."
};

const REFERENCE_TOOLTIPS: Record<string, string> = {
	"(see Exposure, page 205)": "Characters exposed to extreme temperatures must make periodic Constitution (Stamina) tests, starting at TN 9 and increasing by +1 per subsequent test. Failing the test inflicts 1d6 damage, though characters may opt to take a fatigued or exhausted condition instead of the damage. If taken out by exposure, the character falls unconscious, and any further damage causes the dying condition. The frequency of these tests depends on the environment's intensity.",
	"(see Suffocation, page 206)": "A character can hold their breath for a number of rounds equal to twice their Constitution score. Once this time expires, they must pass a Constitution (Stamina) test at the end of each round (starting at TN 9, +1 per round) or immediately fall unconscious. On the very next round, they gain the dying condition and cannot be stabilized until returned to a breathable environment. Once stabilized, they receive the exhausted condition.",
	"(see Vacuum, page 207; or Explosive Decompression, page 44 in Ships of the Expanse)": "On the round following exposure to the vacuum of space, a character's condition immediately worsens to dying. Additionally, the character takes 6d6 damage at the start of each round from extreme cold and radiation, which can be halved with a successful TN 15 Constitution (Tolerance) test. Any character taken out by this exposure damage is instantly dead. Survival is only possible if they are brought into a safe environment and stabilized before Constitution loss or damage kills them."
};

const resolveDiceRolls = (text: string) => {
	if (!text) return text;
	return text.replace(/(\d+)d(\d+)/gi, (match, count, sides) => {
		let total = 0;
		const numDice = parseInt(count, 10);
		const numSides = parseInt(sides, 10);
		for (let i = 0; i < numDice; i++) {
			total += Math.floor(Math.random() * numSides) + 1;
		}
		return total.toString();
	});
};

const FormatMechanics = ({ text, isTooltip = false }: { text: string; isTooltip?: boolean }) => {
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
						<span key={`ref-${i}`} className="relative inline-block group cursor-help mx-0.5 z-10">
							<span className="underline decoration-dashed decoration-slate-500 text-slate-300 hover:text-cyan-400 transition-colors">
								{refPart}
							</span>
							<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-800 text-slate-200 text-xs leading-relaxed rounded-lg border border-slate-600 shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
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

	const DialProgress = () => {
		const radius = 120;
		const stroke = 18;
		const normalizedRadius = radius - stroke * 2;
		const circumference = normalizedRadius * 2 * Math.PI;
		const strokeDashoffset = circumference - (churn / 30) * circumference;
		let colorClass = "text-emerald-500";
		if (churn >= 10) colorClass = "text-amber-400";
		if (churn >= 20) colorClass = "text-orange-500";
		if (churn >= 25) colorClass = "text-red-500";

		const renderMarker = (val: number, markerColorClass: string) => {
			const angle = (val / 30) * 2 * Math.PI;
			const x = radius + normalizedRadius * Math.cos(angle);
			const y = radius + normalizedRadius * Math.sin(angle);
			return <circle key={val} cx={x} cy={y} r="6" className={`transition-colors duration-500 ${markerColorClass}`} fill="currentColor" stroke="#0f172a" strokeWidth="3" />;
		};

		return (
			<div className="relative flex justify-center items-center my-8">
				<svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
					<circle stroke="#1e293b" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
					<circle className={`transition-all duration-700 ease-in-out ${colorClass}`} stroke="currentColor" fill="transparent" strokeWidth={stroke} strokeDasharray={circumference + ' ' + circumference} style={{ strokeDashoffset }} strokeLinecap="round" r={normalizedRadius} cx={radius} cy={radius} />
					{renderMarker(10, churn >= 10 ? 'text-amber-400' : 'text-slate-700')}
					{renderMarker(20, churn >= 20 ? 'text-orange-500' : 'text-slate-700')}
					{renderMarker(30, churn >= 30 ? 'text-red-500' : 'text-slate-700')}
				</svg>
				<div className="absolute flex flex-col items-center justify-center pointer-events-none">
					<span className="text-6xl font-black text-slate-100 tracking-tighter shadow-sm">{churn}</span>
					<span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Pool</span>
				</div>
			</div>
		);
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
					<DialProgress />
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
