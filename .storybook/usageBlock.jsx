import React from 'react';
import { useOf, Source } from '@storybook/addon-docs/blocks';

const componentGuidelines = {
  'Buttons & Actions/Button': 'buttons-and-actions/button',
  'Buttons & Actions/Button Group': 'buttons-and-actions/button-group',
  'Buttons & Actions/Icon Selector': 'buttons-and-actions/icon-selector',
  'Buttons & Actions/Inline Confirm': 'buttons-and-actions/inline-confirm',
  'Buttons & Actions/Segmented Control':
    'buttons-and-actions/segmented-control',
  'Buttons & Actions/Split Button': 'buttons-and-actions/split-button',
  'Buttons & Actions/Status Button': 'buttons-and-actions/status-button',
  'Data Display/Code View': 'data-display/code-view',
  'Data Display/Meta Data': 'data-display/metadata',
  'Data Display/Data Table': 'data-display/data-table',
  'Feedback & Status/Error Block': 'feedback-and-status/error-blocks',
  'Feedback & Status/Loaders': 'feedback-and-status/loader',
  'Feedback & Status/Progress Bar': 'feedback-and-status/progress-bar',
  'Feedback & Status/State Indicator': 'feedback-and-status/state-indicator',
  'Feedback & Status/Notification': 'feedback-and-status/inline-notification',
  'Form Inputs/Checkbox': 'form-inputs/checkbox',
  'Form Inputs/Color Input': 'form-inputs/color-input',
  'Form Inputs/Date Picker': 'form-inputs/date-and-time-picker',
  'Form Inputs/Date Range Picker': 'form-inputs/date-range-picker',
  'Form Inputs/Dropdown': 'form-inputs/dropdown',
  'Form Inputs/File Uploader': 'form-inputs/file-uploader',
  'Form Inputs/Multi Input Field': 'form-inputs/multi-input-field',
  'Form Inputs/Number Input': 'form-inputs/number-input',
  'Form Inputs/Search': 'form-inputs/search',
  'Form Inputs/Slider Input': 'form-inputs/slider-input',
  'Form Inputs/Text Area': 'form-inputs/text-area',
  'Form Inputs/Text Input': 'form-inputs/text-input',
  'Form Inputs/Timepicker': 'form-inputs/time-picker',
  'Form Inputs/Toggle Button': 'form-inputs/toggle-button',
  'Indicators & Labels/Avatar': 'indicators-and-labels/avatar',
  'Indicators & Labels/Badge': 'indicators-and-labels/badge',
  'Indicators & Labels/Health Indicator':
    'indicators-and-labels/health-indicator',
  'Indicators & Labels/Tag': 'indicators-and-labels/tag',
  'Layout & Structure/Accordion': 'layout-and-structure/accordion',
  'Layout & Structure/Card': 'layout-and-structure/card',
  'Layout & Structure/Divider': 'layout-and-structure/divider',
  'Layout & Structure/Page Title': 'layout-and-structure/page-title',
  'Layout & Structure/Split View': 'layout-and-structure/split-view',
  'Layout & Structure/Stepper': 'layout-and-structure/stepper',
  'Layout & Structure/Tabs': 'layout-and-structure/tab',
  'Layout & Structure/Widget': 'layout-and-structure/widget',
  'Navigation/Breadcrumbs': 'navigation/breadcrumbs',
  'Navigation/Link': 'navigation/link',
  'Navigation/Pagination': 'navigation/pagination',
  'Overlays & Floating UI/Modal': 'overlays-and-floating-ui/modal',
  'Overlays & Floating UI/Overflow Menu':
    'overlays-and-floating-ui/overflow-menu',
  'Overlays & Floating UI/Popover': 'overlays-and-floating-ui/popover',
  'Overlays & Floating UI/Side Drawer': 'overlays-and-floating-ui/side-drawer',
  'Overlays & Floating UI/Tooltip': 'overlays-and-floating-ui/tooltip',
  'Search & Filtering/Query Builder': 'search-and-filtering/query-builder',
  'Global Components/Footer': 'global-components/footer',
  'Global Components/Header': 'global-components/header',
  'Global Components/Local Nav': 'global-components/local-navigation',
  'Global Components/UI Shell': 'global-components/ui-shell',
  'AI Components/AI Launch Button': 'ai-components/ai-launch-button',
  'AI Components/AI Sources Feedback': 'ai-components/ai-sources-and-feedback',
  'AI Components/Loaders': 'ai-components/ai-loader',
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
