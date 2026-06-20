import type { Meta, StoryObj } from '@storybook/react';
import { FormatMechanics } from './FormatMechanics';

const meta = {
	component: FormatMechanics,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof FormatMechanics>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		text: 'Make a Basic TN 13 Intelligence (Engineering) test to repair the leak.',
	},
};

export const WithTooltip: Story = {
	args: {
		text: 'A critical breach causes freezing temperatures (see Exposure, page 205) inside the cabin.',
	},
};

export const TooltipOnly: Story = {
	args: {
		text: 'Characters exposed to extreme temperatures must make periodic Constitution (Stamina) tests.',
		isTooltip: true,
	},
};
