import type { Preview } from '@storybook/react-vite';
import React from 'react';
import '../src/index.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#020617' },
      ],
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-slate-950 text-slate-200 font-sans min-h-[300px] p-6 rounded-lg border border-slate-800">
        <Story />
      </div>
    ),
  ],
};

export default preview;