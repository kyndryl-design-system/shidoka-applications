/**
 * Shidoka density switcher for Storybook (density rollout, Stage 1 task 1.4).
 * The "Density" toolbar control is registered in manager.js and shows on story
 * pages only. Comfort is the default and sets nothing, so default renders are
 * unchanged. Compact and Dense set data-kd-density on <html>, which every story
 * inherits. Docs and introduction pages always render in Comfort.
 * URL: ?globals=density:compact
 */
export const DENSITY_MODES = ['comfort', 'compact', 'dense'];

export const DENSITY_ITEMS = [
  { value: 'comfort', title: 'Comfort (default)' },
  { value: 'compact', title: 'Compact' },
  { value: 'dense', title: 'Dense' },
];

export const densityGlobalTypes = {
  density: {
    description: 'Shidoka density mode (data-kd-density)',
  },
};

export const densityInitialGlobals = { density: 'comfort' };

export const clearDensity = () => {
  document.documentElement.removeAttribute('data-kd-density');
};

export const withDensity = (story, context) => {
  const mode = context.globals && context.globals.density;
  if (
    context.viewMode === 'story' &&
    mode &&
    mode !== 'comfort' &&
    DENSITY_MODES.includes(mode)
  ) {
    document.documentElement.setAttribute('data-kd-density', mode);
  } else {
    clearDensity();
  }
  return story();
};
