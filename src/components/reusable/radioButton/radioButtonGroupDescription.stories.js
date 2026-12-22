import { html } from 'lit';
import { useArgs } from 'storybook/preview-api';
import './index';
import '../button';

export default {
  title: 'Examples/Radio Button Group Description',
  tags: ['!autodocs'],
  parameters: {
    controls: { disable: true },
  },
};

const options = html`
  <kyn-radio-button value="1">Option 1</kyn-radio-button>
  <kyn-radio-button value="2">Option 2</kyn-radio-button>
  <kyn-radio-button value="3">Option 3</kyn-radio-button>
`;

export const WithAndWithoutDescription = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 48px;">
      <kyn-radio-button-group name="with-description" label="With description">
        <div slot="description">Description text</div>
        ${options}
      </kyn-radio-button-group>

      <kyn-radio-button-group
        name="without-description"
        label="Without description"
      >
        ${options}
      </kyn-radio-button-group>
    </div>
  `,
};

export const ToggleDescription = {
  args: { showDescription: false },
  render: () => {
    const [args, updateArgs] = useArgs();

    return html`
      <kyn-radio-button-group name="toggle-description" label="Label">
        ${args.showDescription
          ? html`<div slot="description">Description text</div>`
          : null}
        ${options}
      </kyn-radio-button-group>

      <kyn-button
        kind="secondary"
        size="small"
        style="margin-top: 16px;"
        @on-click=${() =>
          updateArgs({ showDescription: !args.showDescription })}
      >
        ${args.showDescription ? 'Remove description' : 'Add description'}
      </kyn-button>
    `;
  },
};
