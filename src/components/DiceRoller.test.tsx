import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import { DiceRoller } from './DiceRoller';

describe('DiceRoller Component', () => {
	let mathRandomSpy: any;

	beforeEach(() => {
		vi.useFakeTimers();
		// Mock Math.random to return 0.5 consistently (meaning 1d6 rolls a 4)
		mathRandomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.5);
	});

	afterEach(() => {
		vi.useRealTimers();
		mathRandomSpy.mockRestore();
	});

	test('renders the initial dice text', () => {
		render(<DiceRoller dice="3d6" />);
		expect(screen.getByText('3d6')).toBeInTheDocument();
		expect(screen.queryByText(/rolled/i)).not.toBeInTheDocument();
	});

	test('updates to show roll result when clicked after brief animation delay', async () => {
		render(<DiceRoller dice="1d6" />);
		
		const button = screen.getByRole('button');
		fireEvent.click(button);
		
		// Advance timers to trigger the setTimeout completion (300ms)
		act(() => {
			vi.advanceTimersByTime(300);
		});

		// 1d6 should be 4 with Math.random returning 0.5
		expect(screen.getByText('1d6 (4)')).toBeInTheDocument();
	});

	test('allows re-rolling when clicked again', async () => {
		render(<DiceRoller dice="2d6" />);
		
		const button = screen.getByRole('button');
		
		// First roll: Math.random is 0.5 -> 2d6 should be 4 + 4 = 8
		fireEvent.click(button);
		act(() => {
			vi.advanceTimersByTime(300);
		});
		expect(screen.getByText('2d6 (8)')).toBeInTheDocument();

		// Change Math.random to return 0.25 (meaning 2d6 rolls a 2 + 2 = 4)
		mathRandomSpy.mockReturnValue(0.25);
		
		// Second roll
		fireEvent.click(button);
		act(() => {
			vi.advanceTimersByTime(300);
		});
		expect(screen.getByText('2d6 (4)')).toBeInTheDocument();
	});
});
