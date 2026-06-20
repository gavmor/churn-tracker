import React from 'react';

interface DialProgressProps {
	churn: number;
}

export const DialProgress = ({ churn }: DialProgressProps) => {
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
		return (
			<circle
				key={val}
				cx={x}
				cy={y}
				r="6"
				className={`transition-colors duration-500 ${markerColorClass}`}
				fill="currentColor"
				stroke="#0f172a"
				strokeWidth="3"
			/>
		);
	};

	return (
		<div className="relative flex justify-center items-center my-8">
			<svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
				<circle stroke="#1e293b" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
				<circle
					className={`transition-all duration-700 ease-in-out ${colorClass}`}
					stroke="currentColor"
					fill="transparent"
					strokeWidth={stroke}
					strokeDasharray={circumference + ' ' + circumference}
					style={{ strokeDashoffset }}
					strokeLinecap="round"
					r={normalizedRadius}
					cx={radius}
					cy={radius}
				/>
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
