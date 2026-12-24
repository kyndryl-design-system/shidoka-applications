import { html } from 'lit';
import { expect } from 'storybook/test';
import './index';

export default {
  title: 'Tests/Components/Page Title',
  component: 'kyn-page-title',
  tags: ['!autodocs'],
  parameters: {
    docs: { disable: true },
    controls: { disable: true },
    density: true,
  },
};

const icon = html`
  <svg slot="icon" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" />
  </svg>
`;

const expectIconLevelWith = async (canvasElement, firstLineSelector) => {
  const pageTitle = canvasElement.querySelector('kyn-page-title');
  await pageTitle.updateComplete;
  await document.fonts.ready;
  const find = (selector) => pageTitle.shadowRoot.querySelector(selector);
  const top = (el) => el.getBoundingClientRect().top;
  const height = (el) => el.getBoundingClientRect().height;

  const iconTop = top(pageTitle.querySelector('[slot="icon"]'));
  const firstLineTop = top(find(firstLineSelector));
  expect(Math.abs(iconTop - firstLineTop)).toBeLessThanOrEqual(0.5);

  // The icon must not grow the row past its text.
  expect(height(find('.page-title-wrapper'))).toBeCloseTo(
    height(find('.page-title-text-wrapper')),
    0
  );
};

const renderWithSubtitle = () => html`
  <kyn-page-title
    pageTitle="Page Title"
    subTitle="Page subtitle"
    style="--kd-density-subtitle-display: block;"
  >
    ${icon}
  </kyn-page-title>
`;

const playWithSubtitle =
  (density) =>
  async ({ canvasElement }) => {
    expect(document.documentElement.getAttribute('data-kd-density')).toBe(
      density
    );
    const subtitle = canvasElement
      .querySelector('kyn-page-title')
      .shadowRoot.querySelector('.page-subtitle');
    expect(subtitle.getBoundingClientRect().height).toBeGreaterThan(0);
    await expectIconLevelWith(canvasElement, '.page-title');
  };

export const IconWithSubtitleComfort = {
  render: () => html`
    <kyn-page-title pageTitle="Page Title" subTitle="Page subtitle">
      ${icon}
    </kyn-page-title>
  `,
  play: playWithSubtitle(null),
};

export const IconWithSubtitleCompact = {
  globals: { density: 'compact' },
  render: renderWithSubtitle,
  play: playWithSubtitle('compact'),
};

export const IconWithSubtitleDense = {
  globals: { density: 'dense' },
  render: renderWithSubtitle,
  play: playWithSubtitle('dense'),
};

export const IconWithHeadline = {
  render: () => html`
    <kyn-page-title headLine="Headline" pageTitle="Page Title">
      ${icon}
    </kyn-page-title>
  `,
  play: async ({ canvasElement }) => {
    await expectIconLevelWith(canvasElement, '.page-headline');
  },
};

export const IconWithContextualTitle = {
  render: () => html`
    <kyn-page-title pageTitle="Application Name" contextual>
      ${icon}
      <kyn-pagetitle-option value="app-1">Application 1</kyn-pagetitle-option>
      <kyn-pagetitle-option value="app-2">Application 2</kyn-pagetitle-option>
    </kyn-page-title>
  `,
  play: async ({ canvasElement }) => {
    await expectIconLevelWith(canvasElement, '.contextual-label');
  },
};

export const IconWithContextualTitleAndHeadline = {
  render: () => html`
    <kyn-page-title headLine="Headline" pageTitle="Application Name" contextual>
      ${icon}
      <kyn-pagetitle-option value="app-1">Application 1</kyn-pagetitle-option>
      <kyn-pagetitle-option value="app-2">Application 2</kyn-pagetitle-option>
    </kyn-page-title>
  `,
  play: async ({ canvasElement }) => {
    await expectIconLevelWith(canvasElement, '.page-headline');
  },
};

const expectIconSize = async (canvasElement, size) => {
  const pageTitle = canvasElement.querySelector('kyn-page-title');
  await pageTitle.updateComplete;
  const { width, height } = pageTitle
    .querySelector('[slot="icon"]')
    .getBoundingClientRect();
  expect(width).toBeCloseTo(size, 1);
  expect(height).toBeCloseTo(size, 1);
};

export const SecondaryIconSize = {
  render: () => html`
    <kyn-page-title type="secondary" pageTitle="Page Title">
      ${icon}
    </kyn-page-title>
  `,
  play: async ({ canvasElement }) => {
    await expectIconSize(canvasElement, 36);
  },
};

export const TertiaryIconSize = {
  render: () => html`
    <kyn-page-title type="tertiary" pageTitle="Page Title">
      ${icon}
    </kyn-page-title>
  `,
  play: async ({ canvasElement }) => {
    await expectIconSize(canvasElement, 28);
  },
};
