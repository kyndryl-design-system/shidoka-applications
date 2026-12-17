/**
 * Shidoka density switcher for Storybook (density rollout, Stage 1 task 1.4).
 * The "Density" toolbar control is registered in manager.js. It shows only on
 * story pages whose parameters set `density: true`: set it in a stories file's
 * default export to opt in every story, or on one story to override. Elsewhere
 * the mode is not applied. Comfort is the default and sets nothing, so default
 * renders are unchanged. Compact and Dense set data-kd-density on <html>, which
 * the story inherits. Docs and introduction pages always render in Comfort.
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
    context.parameters.density === true &&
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
