export const resolveDiceRolls = (text: string): string => {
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
