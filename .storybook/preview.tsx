// .storybook/preview.ts
// TypeScript may complain about side-effect CSS imports if no .d.ts for CSS is present.
// Suppress the check here. For a proper fix, add a global declaration like `declare module '*.css';` in a .d.ts file.

//import '../src/app/globals.css'; // Ajusta la ruta según la ubicación real de tu archivo
import '@/app/globals.css'; // Ajusta la ruta según la ubicación real de tu archivo
import type { Preview } from '@storybook/nextjs-vite';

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
      test: 'todo',
    },
  },
};

export default preview;
