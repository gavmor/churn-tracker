import type { Meta, StoryObj } from '@storybook/react';
import { ChurnCard } from './ChurnCard';
import { CHURN_CARDS } from '../constants';
import React from 'react';

const meta = {
	component: ChurnCard,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof ChurnCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// Individual Card Stories
export const Card1_EnvironmentalBreach: Story = {
	args: {
		card: CHURN_CARDS[0]!,
	},
};

export const Card2_LuckyBreak: Story = {
	args: {
		card: CHURN_CARDS[1]!,
	},
};

export const Card3_SomethingExplodes: Story = {
	args: {
		card: CHURN_CARDS[2]!,
	},
};

// All Cards Gallery
export const AllCardsGallery: Story = {
	args: {
		card: CHURN_CARDS[0]!,
	},
	render: () => (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full p-4 mx-auto">
			{CHURN_CARDS.map((card) => (
				<ChurnCard key={card.id} card={card} />
			))}
		</div>
	),
	parameters: {
		layout: 'fullscreen',
	},
};
