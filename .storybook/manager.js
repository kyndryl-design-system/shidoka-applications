import React from 'react';
import { addons, types, useGlobals, useParameter } from 'storybook/manager-api';
import { Select } from 'storybook/internal/components';
import theme from './theme';
import { defaultConfig } from 'storybook-addon-tag-badges/manager-helpers';
import { DENSITY_ITEMS } from './density.js';

const DensityTool = () => {
  const enabled = useParameter('density', false);
  const [globals, updateGlobals, storyGlobals] = useGlobals();
  if (enabled !== true) return null;
  const current = globals.density || 'comfort';
  const title = (DENSITY_ITEMS.find((item) => item.value === current) || {})
    .title;
  return React.createElement(
    Select,
    {
      key: current,
      defaultOptions: [current],
      options: DENSITY_ITEMS,
      disabled: 'density' in storyGlobals,
      ariaLabel: 'Shidoka density mode (data-kd-density)',
      tooltip: 'Shidoka density mode (data-kd-density)',
      onSelect: (value) => updateGlobals({ density: value }),
      showSelectedOptionTitle: true,
    },
    title || 'Density'
  );
};

addons.register('shidoka/density', () => {
  addons.add('shidoka/density/tool', {
    type: types.TOOL,
    title: 'Density',
    match: ({ viewMode, tabId }) => viewMode === 'story' && !tabId,
    render: DensityTool,
  });
});

addons.setConfig({
  theme: theme,
  tagBadges: [
    // added custom tag badge
    {
      tags: 'updated',
      badge: {
        text: 'Updated',
        style: {
          backgroundColor: '#0255d0',
          color: '#e9f2ff',
        },
        // tooltip: 'Add tooltip text', will be shown on click of toolbar badge
      },
    },
    ...defaultConfig,
  ],
});
