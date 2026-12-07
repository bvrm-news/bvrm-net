import type { ThemeMeta } from '../_engine/types';

// Classic has its own components (not the shared engine), so it only needs a name for the gallery.
export const meta: ThemeMeta = {
  id: 'classic',
  name: 'Classic',
  description: 'Premium editorial newspaper: serif headlines, hairline rules, dark video band.',
};

export const config = { accent: '#d0142f' };
