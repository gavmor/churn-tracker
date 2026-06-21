import { describe, expect, test } from 'vitest';
import { parseText } from './parser';
import type { Token } from './parser';

describe('FormatMechanics Rule Parser', () => {
	test('parses plain text with no mechanics, dice, or references', () => {
		const text = 'Just normal plain text here.';
		const tokens = parseText(text);
		expect(tokens).toEqual([
			{ type: 'text', text: 'Just normal plain text here.' }
		]);
	});

	test('parses dice notations', () => {
		const text = 'Roll 1d6 and then 3d6.';
		const tokens = parseText(text);
		expect(tokens).toEqual([
			{ type: 'text', text: 'Roll ' },
			{ type: 'dice', text: '1d6' },
			{ type: 'text', text: ' and then ' },
			{ type: 'dice', text: '3d6' },
			{ type: 'text', text: '.' }
		]);
	});

	test('parses game mechanics badges', () => {
		const text = 'Make a Basic TN 13 Intelligence check.';
		const tokens = parseText(text);
		expect(tokens).toEqual([
			{ type: 'text', text: 'Make a ' },
			{ type: 'mechanic', text: 'Basic TN 13 Intelligence check' },
			{ type: 'text', text: '.' }
		]);
	});

	test('parses references with parentheses', () => {
		const text = 'Breach triggers temperature drop (see Exposure, page 205) immediately.';
		const tokens = parseText(text);
		expect(tokens).toEqual([
			{ type: 'text', text: 'Breach triggers temperature drop ' },
			{ type: 'reference', text: '(see Exposure, page 205)', value: '(see Exposure, page 205)' },
			{ type: 'text', text: ' immediately.' }
		]);
	});

	test('parses references without parentheses', () => {
		const text = 'A critical air leak happens. After that, see Suffocation, page 206.';
		const tokens = parseText(text);
		expect(tokens).toEqual([
			{ type: 'text', text: 'A critical air leak happens. After that, ' },
			{ type: 'reference', text: 'see Suffocation, page 206', value: '(see Suffocation, page 206)' },
			{ type: 'text', text: '.' }
		]);
	});

	test('prevents collision on numbers inside references (e.g. page 206 is not parsed as dice or mechanic)', () => {
		const text = 'After that, see Suffocation, page 206.';
		const tokens = parseText(text);
		expect(tokens).toEqual([
			{ type: 'text', text: 'After that, ' },
			{ type: 'reference', text: 'see Suffocation, page 206', value: '(see Suffocation, page 206)' },
			{ type: 'text', text: '.' }
		]);
	});

	test('parses complex mixed text preserving sequential order', () => {
		const text = 'Take 1d6 damage. Roll a Constitution test. Also see Exposure, page 205.';
		const tokens = parseText(text);
		expect(tokens[0]).toEqual({ type: 'text', text: 'Take ' });
		expect(tokens[1]).toEqual({ type: 'dice', text: '1d6' });
		expect(tokens[2]).toEqual({ type: 'text', text: ' damage. Roll a ' });
		expect(tokens[3]).toEqual({ type: 'mechanic', text: 'Constitution test' });
		expect(tokens[4]).toEqual({ type: 'text', text: '. Also ' });
		expect(tokens[5]).toEqual({ type: 'reference', text: 'see Exposure, page 205', value: '(see Exposure, page 205)' });
		expect(tokens[6]).toEqual({ type: 'text', text: '.' });
	});
});
