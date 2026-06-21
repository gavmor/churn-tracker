import { REFERENCE_TOOLTIPS } from '../constants';

export type TokenType = 'text' | 'dice' | 'mechanic' | 'reference';

export interface Token {
	type: TokenType;
	text: string;
	value?: string;
}

const normalizeKey = (s: string) => s.replace(/[()]/g, '').trim().toLowerCase();

export const getMatchedReferenceKey = (refPart: string): string | undefined => {
	const normPart = normalizeKey(refPart);
	return Object.keys(REFERENCE_TOOLTIPS).find(k => normalizeKey(k) === normPart);
};

// Patterns aligned with the beginning of a slice
const refRegex = /^\(?see Exposure, page 205\)?|^\(?see Suffocation, page 206\)?|^\(?see Vacuum, page 207; or Explosive Decompression, page 44 in Ships of the Expanse\)?/i;

const mechanicRegex = /^(?:(?:(?:basic|advanced)\s+)?TN\s*\d+(?:\s+[a-z]+(?:\s+\([^)]+\))?)?(?:\s+(?:advanced|basic))?\s+(?:test|check)s?(?:\s*(?:\(threshold\s*\d+\)|with\s+a\s+success\s+threshold\s+of\s+\d+))?|\b(?:accuracy|communication|constitution|dexterity|dex|fighting|intelligence|int|perception|per|strength|str|willpower|will|income|ability)\b(?:\s+\([^)]+\))?\s+(?:test|check)s?|TN\s*by\s*\+\d+|\+\d+\s+to\s+the\s+TN|(?:\bchallenge\s+test\s+with\s+a\s+)?(?:ST|success\s+threshold)\s*of\s*\d+|\bTN\s*\d+\b|[-+]\d+\s*relationship|\+?\d+\s*fortune\b(?:\s*points)?|\d+\s*less\s*sp|\b\d+\s*(?:dmg|damage)\b)/i;

const diceRegex = /^\b(\d+d\d+)\b/i;

export const parseText = (text: string): Token[] => {
	if (!text) return [];

	const tokens: Token[] = [];
	let i = 0;
	let currentText = '';

	const flushText = () => {
		if (currentText) {
			tokens.push({ type: 'text', text: currentText });
			currentText = '';
		}
	};

	while (i < text.length) {
		const slice = text.slice(i);

		// 1. Try Reference match (highest priority)
		const refMatch = slice.match(refRegex);
		if (refMatch) {
			flushText();
			const matchedText = refMatch[0];
			const matchedKey = getMatchedReferenceKey(matchedText);
			tokens.push({
				type: 'reference',
				text: matchedText,
				value: matchedKey || matchedText
			});
			i += matchedText.length;
			continue;
		}

		// 2. Try Mechanic match
		const mechMatch = slice.match(mechanicRegex);
		if (mechMatch) {
			flushText();
			const matchedText = mechMatch[0];
			tokens.push({
				type: 'mechanic',
				text: matchedText
			});
			i += matchedText.length;
			continue;
		}

		// 3. Try Dice match
		const diceMatch = slice.match(diceRegex);
		if (diceMatch) {
			flushText();
			const matchedText = diceMatch[0];
			tokens.push({
				type: 'dice',
				text: matchedText
			});
			i += matchedText.length;
			continue;
		}

		// 4. Accumulate character
		currentText += text[i];
		i++;
	}

	flushText();
	return tokens;
};
