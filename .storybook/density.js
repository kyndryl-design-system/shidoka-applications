/**
 * Shidoka density switcher for Storybook (density rollout, Stage 1 task 1.4).
 * Adds a "Density" toolbar control. Comfort is the default and sets nothing, so
 * default renders are unchanged. Compact and Dense set data-kd-density on <html>,
 * which every story inherits. URL: ?globals=density:compact
 */
export const DENSITY_MODES = ['comfort', 'compact', 'dense'];

export const densityGlobalTypes = {
  density: {
    description: 'Shidoka density mode (data-kd-density)',
    toolbar: {
      title: 'Density',
      items: [
        { value: 'comfort', title: 'Comfort (default)' },
        { value: 'compact', title: 'Compact' },
        { value: 'dense', title: 'Dense' },
      ],
      dynamicTitle: true,
    },
  },
};

export const densityInitialGlobals = { density: 'comfort' };

export const withDensity = (story, context) => {
  const mode = context.globals && context.globals.density;
  const root = document.documentElement;
  if (mode && mode !== 'comfort' && DENSITY_MODES.includes(mode)) {
    root.setAttribute('data-kd-density', mode);
  } else {
    root.removeAttribute('data-kd-density');
  }
  return story();
};
