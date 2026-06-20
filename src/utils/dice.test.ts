import { expect, test, vi, describe, beforeEach, afterEach } from 'vitest';
import { resolveDiceRolls } from './dice';

describe('resolveDiceRolls', () => {
	let mathRandomSpy: any;

	beforeEach(() => {
		// Mock Math.random to return 0.5 consistently for deterministic rolls
		// Math.floor(0.5 * sides) + 1 => Math.floor(0.5 * 6) + 1 = 4
		mathRandomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.5);
	});

	afterEach(() => {
		mathRandomSpy.mockRestore();
	});

	test('returns original string if empty or undefined', () => {
		expect(resolveDiceRolls('')).toBe('');
	});

	test('replaces single die roll correctly', () => {
		// 1d6 should be 4 with Math.random mock returning 0.5
		expect(resolveDiceRolls('Roll 1d6')).toBe('Roll 4');
	});

	test('replaces multiple dice rolls correctly', () => {
		// 2d6 should be 4 + 4 = 8
		expect(resolveDiceRolls('Take 2d6 damage')).toBe('Take 8 damage');
	});

	test('replaces multiple different expressions in same text', () => {
		// 1d6 is 4, 3d8 is 3 * (Math.floor(0.5 * 8) + 1) = 3 * 5 = 15
		expect(resolveDiceRolls('First 1d6 then 3d8')).toBe('First 4 then 15');
	});

	test('is case insensitive', () => {
		expect(resolveDiceRolls('Roll 1D6')).toBe('Roll 4');
	});

	test('selects first choice when random is low', () => {
		mathRandomSpy.mockReturnValue(0.25);
		expect(resolveDiceRolls('{Choice A|Choice B}')).toBe('Choice A');
	});

	test('selects second choice when random is high', () => {
		mathRandomSpy.mockReturnValue(0.75);
		expect(resolveDiceRolls('{Choice A|Choice B}')).toBe('Choice B');
	});
});
