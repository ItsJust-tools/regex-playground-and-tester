import type { ToolConfig } from '@itsjust/core';

export const toolConfig = {
  id: 'regex-playground-and-tester',
  name: 'Regex Playground & Tester',
  description:
    'Write a regular expression and see matches highlight in real time. Inspect capture groups, browse a cheat sheet, and share your playground via URL, file, or clipboard.',
  version: '1.0.0',
  exportFormats: ['json', 'png', 'jpeg', 'webp', 'pdf'],
  features: {
    export: true,
    autoSave: true,
    undoRedo: true,
    sidebar: true,
    statusBar: true,
    darkMode: true,
  },
  theme: {
    accent: '#0ea5e9',
    accentHover: '#0284c7',
    accentSubtle: 'rgba(14, 165, 233, 0.08)',
    brand: 'Regex Playground',
    icon: '.*',
  },
  shortcuts: [
    {
      title: 'Regex Playground',
      shortcuts: [
        {
          keys: 'Ctrl+Enter',
          label: 'Re-run the pattern',
          description: 'evaluate the current pattern against the test string',
        },
        {
          keys: 'Ctrl+S',
          label: 'Save pattern',
          description: 'pin the current pattern to the saved list',
        },
        {
          keys: 'Ctrl+Shift+C',
          label: 'Clear all',
          description: 'empty the pattern, test string, and history',
        },
        {
          keys: 'Ctrl+Shift+E',
          label: 'Export report',
          description: 'download the results as a JSON report',
        },
      ],
    },
  ],
} satisfies ToolConfig;

export default toolConfig;
