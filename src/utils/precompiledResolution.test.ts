import { expect, test, vi, describe, beforeEach, afterEach } from 'vitest';
import { resolvePrecompiledChoices } from './precompiledResolution';

describe('resolvePrecompiledChoices (Pattern 2a: Precompiled-Resolution)', () => {
	let mathRandomSpy: any;

	beforeEach(() => {
		// Mock Math.random to return 0.5 consistently
		mathRandomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.5);
	});

	afterEach(() => {
		mathRandomSpy.mockRestore();
	});

	test('returns original string if empty or undefined', () => {
		expect(resolvePrecompiledChoices('')).toBe('');
	});

	test('selects first choice when random is low', () => {
		mathRandomSpy.mockReturnValue(0.25);
		expect(resolvePrecompiledChoices('{Choice A|Choice B}')).toBe('Choice A');
	});

	test('selects second choice when random is high', () => {
		mathRandomSpy.mockReturnValue(0.75);
		expect(resolvePrecompiledChoices('{Choice A|Choice B}')).toBe('Choice B');
	});
});
