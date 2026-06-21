/**
 * Pattern 2a: Precompiled-Resolution
 * 
 * Resolves procedural narrative branches (e.g. choice sets formatted as {Option A|Option B}) 
 * before rendering, storing the finalized text outcome inside the session history state.
 * This decouples static layout structure from runtime randomness at generation time.
 */
export const resolvePrecompiledChoices = (text: string): string => {
	if (!text) return text;
	
	// Resolve procedural choices: e.g. {Choice A|Choice B}
	const result = text.replace(/\{([^{}]+)\}/g, (match, choicesStr) => {
		const choices = choicesStr.split('|');
		if (choices.length <= 1) return match;
		const randomIndex = Math.floor(Math.random() * choices.length);
		return choices[randomIndex] ?? '';
	});

	return result;
};
