import type { Meta, StoryObj } from '@storybook/react';
import { DialProgress } from './DialProgress';

const meta = {
	component: DialProgress,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof DialProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Zero: Story = {
	args: {
		churn: 0,
	},
};

export const Ten: Story = {
	args: {
		churn: 10,
	},
};

export const Twenty: Story = {
	args: {
		churn: 20,
	},
};

export const TwentyFive: Story = {
	args: {
		churn: 25,
	},
};

export const Thirty: Story = {
	args: {
		churn: 30,
	},
};
