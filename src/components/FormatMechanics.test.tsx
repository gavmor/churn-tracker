import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import { FormatMechanics } from './FormatMechanics';

describe('FormatMechanics Component', () => {
	test('renders plain text as is', () => {
		render(<FormatMechanics text="Just a simple sentence." />);
		expect(screen.getByText('Just a simple sentence.')).toBeInTheDocument();
	});

	test('renders dice roller for dice notations', () => {
		render(<FormatMechanics text="Roll 2d6 and check." />);
		expect(screen.getByText('2d6')).toBeInTheDocument();
		expect(screen.getByRole('button')).toHaveTextContent('2d6');
	});

	test('renders game mechanic badge', () => {
		const { container } = render(<FormatMechanics text="Make a TN 15 Dexterity test." />);
		expect(screen.getByText('TN 15 Dexterity test')).toBeInTheDocument();
		
		// The element should have mechanic badge styling classes
		const badge = screen.getByText('TN 15 Dexterity test');
		expect(badge).toHaveClass('bg-cyan-950');
	});

	test('renders reference popover button and popover content', () => {
		render(<FormatMechanics text="See Suffocation (see Suffocation, page 206)." />);
		
		const button = screen.getByRole('button', { name: /(see Suffocation, page 206)/i });
		expect(button).toBeInTheDocument();
		expect(button).toHaveAttribute('popoverTarget');

		const popoverTargetId = button.getAttribute('popoverTarget');
		expect(popoverTargetId).not.toBeNull();

		// Popover div should exist with matching id and popover="auto"
		const popover = screen.getByText((content, element) => {
			return element?.id === popoverTargetId && element?.getAttribute('popover') === 'auto';
		});
		expect(popover).toBeInTheDocument();
		
		// Inside the popover it should recursively render the tooltip description
		// (e.g. Exposure, stamina tests, Constitution score, Rounds)
		expect(screen.getByText(/hold their breath/i)).toBeInTheDocument();
	});

	test('renders mechanic badge inside tooltip with tooltip-specific styling', () => {
		// Suffocation tooltip description contains: Constitution (Stamina) test, round, etc.
		// Since it's inside a tooltip (isTooltip = true), mechanics badges use slightly different classes (like bg-cyan-900/40)
		const { container } = render(<FormatMechanics text="(see Suffocation, page 206)" />);
		
		// Wait, the mechanic inside the tooltip: 'Constitution (Stamina) test'
		const tooltipMech = screen.getByText('Constitution (Stamina) test');
		expect(tooltipMech).toBeInTheDocument();
		expect(tooltipMech).toHaveClass('bg-cyan-900/40');
	});
});
