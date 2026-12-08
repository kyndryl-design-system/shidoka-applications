import React from 'react';
import { useOf, Source } from '@storybook/addon-docs/blocks';

const componentGuidelines = {
  'Buttons & Actions/Button': 'buttons-and-actions/buttons',
  'Buttons & Actions/Button Group': 'buttons-and-actions/button-groups',
  'Buttons & Actions/Icon Selector': 'buttons-and-actions/icon-selector',
  'Buttons & Actions/Inline Confirm': 'buttons-and-actions/inline-confirm',
  'Buttons & Actions/Segmented Control':
    'buttons-and-actions/segmented-control',
  'Buttons & Actions/Split Button': 'buttons-and-actions/split-buttons',
  'Buttons & Actions/Status Button': 'buttons-and-actions/status-buttons',
  'Data Display/Code View': 'data-display/code-view',
  'Data Display/Meta Data': 'data-display/metadata',
  'Data Display/Data Table': 'data-display/data-tables',
  'Feedback & Status/Error Block': 'feedback-and-status/error-blocks',
  'Feedback & Status/Loaders': 'feedback-and-status/loaders',
  'Feedback & Status/Progress Bar': 'feedback-and-status/progress-bars',
  'Feedback & Status/State Indicator': 'feedback-and-status/state-indicators',
  'Feedback & Status/Notification': 'feedback-and-status/inline-notifications',
  'Form Inputs/Checkbox': 'form-inputs/checkboxes',
  'Form Inputs/Color Input': 'form-inputs/color-inputs',
  'Form Inputs/Date Picker': 'form-inputs/date-and-time-pickers',
  'Form Inputs/Date Range Picker': 'form-inputs/date-range-pickers',
  'Form Inputs/Dropdown': 'form-inputs/dropdowns',
  'Form Inputs/File Uploader': 'form-inputs/file-uploader',
  'Form Inputs/Multi Input Field': 'form-inputs/multi-input-fields',
  'Form Inputs/Number Input': 'form-inputs/number-inputs',
  'Form Inputs/Search': 'form-inputs/search',
  'Form Inputs/Slider Input': 'form-inputs/slider-inputs',
  'Form Inputs/Text Area': 'form-inputs/text-areas',
  'Form Inputs/Text Input': 'form-inputs/text-inputs',
  'Form Inputs/Timepicker': 'form-inputs/time-pickers',
  'Form Inputs/Toggle Button': 'form-inputs/toggle-buttons',
  'Indicators & Labels/Avatar': 'indicators-and-labels/avatars',
  'Indicators & Labels/Badge': 'indicators-and-labels/badges',
  'Indicators & Labels/Health Indicator':
    'indicators-and-labels/health-indicators',
  'Indicators & Labels/Tag': 'indicators-and-labels/tags',
  'Layout & Structure/Accordion': 'layout-and-structure/accordions',
  'Layout & Structure/Card': 'layout-and-structure/cards',
  'Layout & Structure/Divider': 'layout-and-structure/dividers',
  'Layout & Structure/Page Title': 'layout-and-structure/page-titles',
  'Layout & Structure/Split View': 'layout-and-structure/split-view',
  'Layout & Structure/Stepper': 'layout-and-structure/steppers',
  'Layout & Structure/Tabs': 'layout-and-structure/tabs',
  'Layout & Structure/Widget': 'layout-and-structure/widgets',
  'Navigation/Breadcrumbs': 'navigation/breadcrumbs',
  'Navigation/Link': 'navigation/links',
  'Navigation/Pagination': 'navigation/pagination',
  'Overlays & Floating UI/Modal': 'overlays-and-floating-ui/modals',
  'Overlays & Floating UI/Overflow Menu':
    'overlays-and-floating-ui/overflow-menus',
  'Overlays & Floating UI/Popover': 'overlays-and-floating-ui/popovers',
  'Overlays & Floating UI/Side Drawer': 'overlays-and-floating-ui/side-drawers',
  'Overlays & Floating UI/Tooltip': 'overlays-and-floating-ui/tooltips',
  'Search & Filtering/Query Builder': 'search-and-filtering/query-builder',
  'Global Components/Footer': 'global-components/footers',
  'Global Components/Header': 'global-components/headers',
  'Global Components/Local Nav': 'global-components/local-navigation',
  'Global Components/UI Shell': 'global-components/ui-shell',
  'AI Components/AI Launch Button': 'ai-components/ai-launch-button',
  'AI Components/AI Sources Feedback': 'ai-components/ai-sources-and-feedback',
  'AI Components/Loaders': 'ai-components/ai-loaders',
};

// ai loaders story lives outside the component folder, so we need an explicit source path.
const componentSourceOverrides = {
  'kyn-ai-loader': {
    githubPath: 'src/components/reusable/loaders/aiLoader.ts',
    importPath:
      '@kyndryl-design-system/shidoka-applications/components/reusable/loaders/aiLoader',
  },
};

export const UsageExample = () => {
  const resolvedOf = useOf('story');

  const storyComponent = resolvedOf?.story?.component;
  const storyFileName = resolvedOf?.story?.parameters?.fileName;
  const storyTitle = resolvedOf?.story?.title;

  if (!storyComponent || !storyFileName) {
    return null;
  }

  const TagHtml = `<${storyComponent}></${storyComponent}>`;
  const sourceOverride = componentSourceOverrides[storyComponent];
  const FileName = storyFileName
    .split('./src')
    .join('@kyndryl-design-system/shidoka-applications')
    .split('/');
  FileName.pop();
  const importPath = sourceOverride?.importPath ?? FileName.join('/');
  const sourcePath = storyFileName
    .replace(/^\.\//, '')
    .split('/')
    .slice(0, -1)
    .join('/');
  const GitHubUrl = sourceOverride?.githubPath
    ? `https://github.com/kyndryl-design-system/shidoka-applications/blob/main/${sourceOverride.githubPath}`
    : `https://github.com/kyndryl-design-system/shidoka-applications/tree/main/${sourcePath}`;
  const titleParts =
    storyTitle
      ?.replace(/^Components\//, '')
      .split('/')
      .map((part) => part.trim())
      .filter(Boolean) ?? [];
  const guidelinesPath = componentGuidelines[titleParts.slice(0, 2).join('/')];
  const GuidelinesUrl = guidelinesPath
    ? `https://kyndryl.gitbook.io/shidoka-design-system/components/${guidelinesPath}#guidelines`
    : null;

  return (
    <>
      <h2 id="usage">Usage</h2>

      <h3 id="usage-js-import">JS Import</h3>
      <Source code={`import '${importPath}';`} />

      <h3 id="usage-html-tag">HTML Tag</h3>
      <Source code={TagHtml} />

      <h3 id="usage-source">Source Code</h3>
      <a href={GitHubUrl} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
      {GuidelinesUrl && (
        <>
          <h3 id="usage-guidelines">Component Guidelines</h3>
          <a href={GuidelinesUrl} target="_blank" rel="noreferrer">
            View on GitBook
          </a>
        </>
      )}
    </>
  );
};
