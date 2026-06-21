import type { Meta, StoryObj } from '@storybook/react';
import { ChurnLogEntry } from './ChurnLogEntry';
import { CHURN_CARDS } from '../constants';
import React from 'react';

const meta = {
	component: ChurnLogEntry,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof ChurnLogEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Minor: Story = {
	args: {
		time: '12:00 PM',
		level: 10,
		severity: 'MINOR',
		card: CHURN_CARDS[0]!.title,
		body: CHURN_CARDS[0]!.minor,
	},
};

export const Major: Story = {
	args: {
		time: '12:05 PM',
		level: 20,
		severity: 'MAJOR',
		card: CHURN_CARDS[0]!.title,
		body: CHURN_CARDS[0]!.major,
	},
};

export const Epic: Story = {
	args: {
		time: '12:10 PM',
		level: 30,
		severity: 'EPIC',
		card: CHURN_CARDS[0]!.title,
		body: CHURN_CARDS[0]!.epic,
	},
};

export const None: Story = {
	args: {
		time: '12:15 PM',
		level: 10,
		severity: 'NONE',
		card: 'Mercy of the Void',
		body: 'You narrowly escaped the whims of fate this time.',
	},
};

// Gallery of all severity levels for all cards in a simulated feed
export const AllEventsLogFeed: Story = {
	args: {
		time: '12:00 PM',
		level: 10,
		severity: 'MINOR',
		card: 'Dummy',
		body: 'Dummy',
	},
	render: () => {
		const logEntries: Array<{
			id: string;
			time: string;
			level: number;
			severity: 'MINOR' | 'MAJOR' | 'EPIC';
			card: string;
			body: string;
		}> = [];

		CHURN_CARDS.forEach((card, index) => {
			const timeMinute = String((index * 5) % 60).padStart(2, '0');
			const timeHour = String(12 + Math.floor((index * 5) / 60));
			const time = `${timeHour}:${timeMinute} PM`;

			logEntries.push({
				id: `${card.id}-minor`,
				time,
				level: 10,
				severity: 'MINOR',
				card: card.title,
				body: card.minor,
			});
			logEntries.push({
				id: `${card.id}-major`,
				time,
				level: 20,
				severity: 'MAJOR',
				card: card.title,
				body: card.major,
			});
			logEntries.push({
				id: `${card.id}-epic`,
				time,
				level: 30,
				severity: 'EPIC',
				card: card.title,
				body: card.epic,
			});
		});

		return (
			<div className="flex flex-col gap-3 max-w-md w-full p-4 mx-auto bg-slate-950 rounded-xl border border-slate-800 shadow-2xl h-[600px] overflow-y-auto custom-scrollbar">
				<div className="text-slate-400 font-bold uppercase tracking-wider text-xs border-b border-slate-800 pb-2 mb-1">
					Simulated Session Log ({logEntries.length} Events)
				</div>
				{logEntries.map((entry) => (
					<ChurnLogEntry
						key={entry.id}
						time={entry.time}
						level={entry.level}
						severity={entry.severity}
						card={entry.card}
						body={entry.body}
					/>
				))}
			</div>
		);
	},
	parameters: {
		layout: 'fullscreen',
	},
};

export const TooltipOpen: Story = {
	args: {
		time: '12:00 PM',
		level: 10,
		severity: 'MINOR',
		card: CHURN_CARDS[0]!.title,
		body: CHURN_CARDS[0]!.minor,
	},
	play: async ({ canvasElement }) => {
		// Wait for component to mount and layout to stabilize
		await new Promise((resolve) => setTimeout(resolve, 150));
		const button = canvasElement.querySelector('button[popovertarget]');
		if (button instanceof HTMLButtonElement) {
			button.click();
		}
	},
};
