import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AbilityTest } from './AbilityTest';

describe('AbilityTest Component', () => {
	test('renders a basic ability test correctly', () => {
		render(<AbilityTest testType="Basic" tn={11} ability="Dexterity" />);
		
		expect(screen.getByText('Basic Test')).toBeInTheDocument();
		expect(screen.getByText('TN 11')).toBeInTheDocument();
		expect(screen.getByText('Dexterity')).toBeInTheDocument();
	});

	test('formats array of focuses with or', () => {
		render(
			<AbilityTest
				testType="Basic"
				tn={13}
				ability="Perception"
				focus={['Seeing', 'Hearing']}
			/>
		);
		expect(screen.getByText('(Seeing or Hearing)')).toBeInTheDocument();
	});

	test('appends required when focusRequired is true', () => {
		render(
			<AbilityTest
				testType="Basic"
				tn={15}
				ability="Intelligence"
				focus="Cryptography"
				focusRequired={true}
			/>
		);
		expect(screen.getByText('(Cryptography required)')).toBeInTheDocument();
	});

	test('renders Advanced test parameters (ST, Time Increment)', () => {
		render(
			<AbilityTest
				testType="Advanced"
				tn={15}
				ability="Intelligence"
				successThreshold={15}
				timeIncrement="10 minutes"
			/>
		);
		expect(screen.getByText('Advanced Test')).toBeInTheDocument();
		expect(screen.getByText('ST 15, 10 minutes')).toBeInTheDocument();
	});

	test('renders Challenge consequences', () => {
		const consequences = {
			minor: 'Increase TN by +2',
			moderate: 'Lose half progress',
			major: 'Reset test completely',
		};
		render(
			<AbilityTest
				testType="Challenge"
				tn={15}
				ability="Strength"
				consequences={consequences}
			/>
		);
		expect(screen.getByText('Challenge Test')).toBeInTheDocument();
		expect(screen.getByText('Consequences')).toBeInTheDocument();
		expect(screen.getByText('Increase TN by +2')).toBeInTheDocument();
		expect(screen.getByText('Lose half progress')).toBeInTheDocument();
		expect(screen.getByText('Reset test completely')).toBeInTheDocument();
	});

	test('renders Game Master\'s Choice when ability and TN are null/omitted', () => {
		render(<AbilityTest testType="Challenge" successThreshold={15} />);
		
		expect(screen.getByText('Game Master\'s Choice')).toBeInTheDocument();
		expect(screen.getByText(/The GM chooses the appropriate Ability/)).toBeInTheDocument();
	});
});
