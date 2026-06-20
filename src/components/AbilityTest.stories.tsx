import type { Meta, StoryObj } from '@storybook/react';
import { AbilityTest } from './AbilityTest';

const meta = {
	component: AbilityTest,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof AbilityTest>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		testType: 'Basic',
		tn: 11,
		ability: 'Dexterity',
	},
};

export const BasicWithFocus: Story = {
	args: {
		testType: 'Basic',
		tn: 13,
		ability: 'Intelligence',
		focus: 'Engineering',
	},
};

export const BasicWithRequiredFocus: Story = {
	args: {
		testType: 'Basic',
		tn: 15,
		ability: 'Intelligence',
		focus: 'Cryptography',
		focusRequired: true,
	},
};

export const Opposed: Story = {
	args: {
		testType: 'Opposed',
		tn: 12,
		ability: 'Communication',
		focus: 'Persuasion',
	},
};

export const Advanced: Story = {
	args: {
		testType: 'Advanced',
		tn: 15,
		ability: 'Intelligence',
		focus: 'Engineering',
		successThreshold: 15,
		timeIncrement: '10 minutes',
	},
};

export const Challenge: Story = {
	args: {
		testType: 'Challenge',
		tn: 13,
		ability: 'Dexterity',
		focus: 'Acrobatics',
		successThreshold: 10,
		timeIncrement: '1 round',
		consequences: {
			minor: 'Increase TN by +2 for next roll.',
			moderate: 'Lose half of accumulated progress.',
			major: 'Fail the test completely and trigger hazard.',
		},
	},
};

export const GMsChoiceFallback: Story = {
	args: {
		testType: 'Challenge',
		successThreshold: 15,
	},
};
