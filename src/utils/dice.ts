export const resolveDiceRolls = (text: string): string => {
	if (!text) return text;
	
	// 1. Resolve standard dice rolls: e.g. 1d6
	let result = text.replace(/(\d+)d(\d+)/gi, (match, count, sides) => {
		let total = 0;
		const numDice = parseInt(count, 10);
		const numSides = parseInt(sides, 10);
		for (let i = 0; i < numDice; i++) {
			total += Math.floor(Math.random() * numSides) + 1;
		}
		return total.toString();
	});

	// 2. Resolve choices: e.g. {Choice A|Choice B}
	result = result.replace(/\{([^{}]+)\}/g, (match, choicesStr) => {
		const choices = choicesStr.split('|');
		if (choices.length <= 1) return match;
		const randomIndex = Math.floor(Math.random() * choices.length);
		return choices[randomIndex] ?? '';
	});

	return result;
};
