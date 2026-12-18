import { useId, useState, type ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { ColorSwatch, ColorSwatchGroup, FieldLegend, FieldSet } from '@strapi/design-system/next';
import { default as outdent } from 'outdent';
import { fn } from 'storybook/test';

type ColorSwatchGroupArgs = ComponentProps<typeof ColorSwatchGroup>;

const COLORS = [
  { value: 'violet', name: 'Violet', color: '#7c3aed' },
  { value: 'rose', name: 'Rose', color: '#f43f5e' },
  { value: 'amber', name: 'Amber', color: '#f59e0b' },
  { value: 'emerald', name: 'Emerald', color: '#10b981' },
  { value: 'sky', name: 'Sky', color: '#0ea5e9' },
];

const toCode = (variable: string, colors: typeof COLORS) =>
  `const ${variable} = [\n${colors
    .map(({ value, name, color }) => `  { value: '${value}', name: '${name}', color: '${color}' },`)
    .join('\n')}\n];`;

const COLORS_CODE = toCode('colors', COLORS);

const meta: Meta<ColorSwatchGroupArgs> = {
  title: 'Next/ColorSwatch',
  component: ColorSwatchGroup,
  parameters: { controls: { disable: true } },
  argTypes: {
    defaultValue: {
      control: 'select',
      options: COLORS.map((color) => color.value),
      description: 'The value of the swatch that is checked on the first render.',
    },
    disabled: {
      description: 'If true, the user cannot change the value.',
    },
  },
};

export default meta;

type Story = StoryObj<ColorSwatchGroupArgs>;

export const Base = {
  name: 'base',
  args: {
    defaultValue: 'violet',
    disabled: false,
    onValueChange: fn(),
  },
  render: function Render(args) {
    return (
      <ColorSwatchGroup key={args.defaultValue} aria-label="Color" {...args}>
        {COLORS.map((item) => (
          <ColorSwatch key={item.value} value={item.value} color={item.color} aria-label={item.name} />
        ))}
      </ColorSwatchGroup>
    );
  },
  parameters: {
    controls: { disable: false },
    docs: {
      source: {
        code: outdent`
          import { ColorSwatch, ColorSwatchGroup } from '@strapi/design-system/next';

          ${COLORS_CODE}

          export const ColorPicker = () => (
            <ColorSwatchGroup aria-label="Color" defaultValue="violet">
              {colors.map((item) => (
                <ColorSwatch key={item.value} value={item.value} color={item.color} aria-label={item.name} />
              ))}
            </ColorSwatchGroup>
          );
        `,
      },
    },
  },
} satisfies Story;

export const Controlled = {
  name: 'controlled',
  render: function Render() {
    const id = useId();
    const [value, setValue] = useState('violet');
    const selected = COLORS.find((item) => item.value === value);

    return (
      <FieldSet>
        <FieldLegend variant="label">
          <span id={`${id}-label`}>Color</span>
          <span aria-hidden className="ml-2 font-normal text-muted-foreground">
            {selected?.name}
          </span>
        </FieldLegend>
        <ColorSwatchGroup aria-labelledby={`${id}-label`} value={value} onValueChange={setValue}>
          {COLORS.map((item) => (
            <ColorSwatch key={item.value} value={item.value} color={item.color} aria-label={item.name} />
          ))}
        </ColorSwatchGroup>
      </FieldSet>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId, useState } from 'react';

          import { ColorSwatch, ColorSwatchGroup, FieldLegend, FieldSet } from '@strapi/design-system/next';

          ${COLORS_CODE}

          export const ColorPicker = () => {
            const id = useId();
            const [value, setValue] = useState('violet');
            const selected = colors.find((item) => item.value === value);

            return (
              <FieldSet>
                <FieldLegend variant="label">
                  <span id={\`\${id}-label\`}>Color</span>
                  <span aria-hidden className="ml-2 font-normal text-muted-foreground">
                    {selected?.name}
                  </span>
                </FieldLegend>
                <ColorSwatchGroup aria-labelledby={\`\${id}-label\`} value={value} onValueChange={setValue}>
                  {colors.map((item) => (
                    <ColorSwatch key={item.value} value={item.value} color={item.color} aria-label={item.name} />
                  ))}
                </ColorSwatchGroup>
              </FieldSet>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const Disabled = {
  name: 'disabled',
  render: function Render() {
    return (
      <div className="flex flex-col gap-4">
        <ColorSwatchGroup aria-label="One color disabled" defaultValue="violet">
          {COLORS.map((item) => (
            <ColorSwatch
              key={item.value}
              value={item.value}
              color={item.color}
              aria-label={item.name}
              disabled={item.value === 'amber'}
            />
          ))}
        </ColorSwatchGroup>
        <ColorSwatchGroup aria-label="Every color disabled" defaultValue="violet" disabled>
          {COLORS.map((item) => (
            <ColorSwatch key={item.value} value={item.value} color={item.color} aria-label={item.name} />
          ))}
        </ColorSwatchGroup>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { ColorSwatch, ColorSwatchGroup } from '@strapi/design-system/next';

          ${COLORS_CODE}

          export const DisabledColorPickers = () => (
            <>
              <ColorSwatchGroup aria-label="One color disabled" defaultValue="violet">
                {colors.map((item) => (
                  <ColorSwatch
                    key={item.value}
                    value={item.value}
                    color={item.color}
                    aria-label={item.name}
                    disabled={item.value === 'amber'}
                  />
                ))}
              </ColorSwatchGroup>
              <ColorSwatchGroup aria-label="Every color disabled" defaultValue="violet" disabled>
                {colors.map((item) => (
                  <ColorSwatch key={item.value} value={item.value} color={item.color} aria-label={item.name} />
                ))}
              </ColorSwatchGroup>
            </>
          );
        `,
      },
    },
  },
} satisfies Story;
