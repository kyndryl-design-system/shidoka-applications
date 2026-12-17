import { html } from 'lit';
import { unsafeSVG } from 'lit-html/directives/unsafe-svg.js';
import '../components/reusable/widget';
import '../components/reusable/badge';
import '../components/reusable/tag';
import '../components/reusable/button';
import '../components/reusable/overflowMenu';

import '@kyndryl-design-system/shidoka-foundation/css/typography.css';
import verificationIcon from '@kyndryl-design-system/shidoka-icons/svg/monochrome/16/verification-in-progress.svg';

export default {
  title: 'Patterns/Catalog Card',
  component: 'kyn-widget',
  parameters: {
    density: true,
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/?node-id=45373-18839',
    },
  },
  decorators: [
    (story) => html`
      <style>
        .catalog-card {
          display: block;
          width: 317px;
        }
        .catalog-card-base {
          display: flex;
          flex-direction: column;
          gap: var(--kd-density-m, 16px);
          padding: var(--kd-density-xs, 8px);
          padding-bottom: calc(2 * var(--kd-density-xs, 8px));
        }
        .catalog-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .catalog-card-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .catalog-card-header {
          display: flex;
          flex-direction: column;
          gap: var(--kd-density-xxs, 4px);
        }
        .catalog-card-title {
          margin: 0;
          color: var(--kd-color-text-level-primary);
        }
        .catalog-card-subtitle {
          display: flex;
          flex-direction: column;
          gap: 2px;
          color: var(--kd-color-text-level-secondary);
        }
        .catalog-card-description {
          margin: 0;
          color: var(--kd-color-text-level-primary);
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .catalog-card-tags {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
        }
        .catalog-card-more {
          color: var(--kd-color-text-level-primary);
        }
        .catalog-card-footer {
          display: flex;
          align-items: center;
          min-height: 32px;
          justify-content: space-between;
          gap: var(--kd-density-xs, 8px);
          color: var(--kd-color-text-level-secondary);
        }
      </style>
      ${story()}
    `,
  ],
};

const tags = [
  'research',
  'web-search',
  'question-answering',
  'decision-making',
  'decision-making',
];

const args = {
  cardTitle: 'Ticket Triage Agent',
  subtitle: 'kyndryl-cto',
  version: 'v1.0.0',
  description:
    'A full-stack AI chatbot application with FastAPI backend, Next.js frontend, and PostgreSQL database, designed for deployment on AWS EKS.',
  timestamp: '02/09/2026 09:25:30',
  showBadge: true,
  showCtaButton: false,
  selectable: false,
  selected: false,
  disabled: false,
};

export const CatalogCard = {
  args,
  render: (args) => html`
    <kyn-widget
      class="catalog-card"
      removeHeader
      ?selectable=${args.selectable}
      ?selected=${args.selected}
      ?disabled=${args.disabled}
    >
      <div class="catalog-card-base">
        <div class="catalog-card-top">
          ${args.showBadge
            ? html`
                <kyn-badge label="Unverified" status="warning">
                  ${unsafeSVG(verificationIcon)}
                </kyn-badge>
              `
            : html`<span></span>`}
          <kyn-overflow-menu anchorRight>
            <kyn-overflow-menu-item>Option 1</kyn-overflow-menu-item>
            <kyn-overflow-menu-item>Option 2</kyn-overflow-menu-item>
          </kyn-overflow-menu>
        </div>

        <div class="catalog-card-content">
          <div class="catalog-card-header">
            <h2
              class="catalog-card-title kd-type--body-02 kd-type--weight-medium"
            >
              ${args.cardTitle}
            </h2>
            <div class="catalog-card-subtitle kd-type--ui-03">
              <span>${args.subtitle}</span>
              <span>${args.version}</span>
            </div>
          </div>
          <p class="catalog-card-description kd-type--ui-02">
            ${args.description}
          </p>
        </div>

        <div class="catalog-card-tags">
          ${tags.map((tag) => html`<kyn-tag label=${tag}></kyn-tag>`)}
          <span class="catalog-card-more kd-type--ui-02">+5</span>
        </div>
      </div>

      <div slot="footer" class="catalog-card-footer kd-type--ui-03">
        <span>${args.timestamp}</span>
        ${args.showCtaButton
          ? html`<kyn-button kind="secondary" size="small">Action</kyn-button>`
          : null}
      </div>
    </kyn-widget>
  `,
};
