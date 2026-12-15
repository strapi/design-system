import { useId, type ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  RadioGroup,
  RadioGroupItem,
} from '@strapi/design-system/next';
import { default as outdent } from 'outdent';
import { fn } from 'storybook/test';

type RadioGroupArgs = ComponentProps<typeof RadioGroup>;

const OPTIONS = [
  { value: 'central', title: 'Central', description: 'Every space shares the same documents.' },
  { value: 'per-space', title: 'Per space', description: 'Each space has its own documents.' },
  { value: 'private', title: 'Private', description: 'Only the administrators see the documents.' },
];

// The snippets declare the same options as the stories
const OPTIONS_CODE = `const options = [\n${OPTIONS.map(
  ({ value, title, description }) => `  { value: '${value}', title: '${title}', description: '${description}' },`,
).join('\n')}\n];`;

const meta: Meta<RadioGroupArgs> = {
  title: 'Next/RadioGroup',
  component: RadioGroup,
  // Only Base uses args, so the other stories hide controls that would change nothing
  parameters: { controls: { disable: true } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '40rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    defaultValue: {
      control: 'select',
      options: OPTIONS.map((option) => option.value),
      description: 'The value of the item that is checked on the first render.',
    },
    disabled: {
      description: 'If true, the user cannot change the value.',
    },
  },
};

export default meta;

type Story = StoryObj<RadioGroupArgs>;

export const Base = {
  name: 'base',
  args: {
    defaultValue: 'central',
    disabled: false,
    onValueChange: fn(),
  },
  render: function Render(args) {
    const id = useId();

    return (
      // `defaultValue` applies only on the first render, so a new value from the control mounts a new group
      <RadioGroup key={args.defaultValue} aria-label="Content availability" {...args}>
        {OPTIONS.map((option) => (
          <Field key={option.value} orientation="horizontal">
            <RadioGroupItem value={option.value} id={`${id}-${option.value}`} />
            <FieldLabel htmlFor={`${id}-${option.value}`}>{option.title}</FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    );
  },
  parameters: {
    controls: { disable: false },
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import { Field, FieldLabel, RadioGroup, RadioGroupItem } from '@strapi/design-system/next';

          ${OPTIONS_CODE}

          export const AvailabilityRadioGroup = () => {
            const id = useId();

            return (
              <RadioGroup aria-label="Content availability" defaultValue="central">
                {options.map((option) => (
                  <Field key={option.value} orientation="horizontal">
                    <RadioGroupItem value={option.value} id={\`\${id}-\${option.value}\`} />
                    <FieldLabel htmlFor={\`\${id}-\${option.value}\`}>{option.title}</FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const WithDescriptions = {
  name: 'with descriptions',
  render: function Render() {
    const id = useId();

    return (
      <RadioGroup aria-label="Content availability" defaultValue="central">
        {OPTIONS.map((option) => (
          <Field key={option.value} orientation="horizontal">
            <RadioGroupItem
              value={option.value}
              id={`${id}-${option.value}`}
              aria-describedby={`${id}-${option.value}-description`}
            />
            <FieldContent>
              <FieldLabel htmlFor={`${id}-${option.value}`}>{option.title}</FieldLabel>
              <FieldDescription id={`${id}-${option.value}-description`}>{option.description}</FieldDescription>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import {
            Field,
            FieldContent,
            FieldDescription,
            FieldLabel,
            RadioGroup,
            RadioGroupItem,
          } from '@strapi/design-system/next';

          ${OPTIONS_CODE}

          export const AvailabilityRadioGroup = () => {
            const id = useId();

            return (
              <RadioGroup aria-label="Content availability" defaultValue="central">
                {options.map((option) => (
                  <Field key={option.value} orientation="horizontal">
                    <RadioGroupItem
                      value={option.value}
                      id={\`\${id}-\${option.value}\`}
                      aria-describedby={\`\${id}-\${option.value}-description\`}
                    />
                    <FieldContent>
                      <FieldLabel htmlFor={\`\${id}-\${option.value}\`}>{option.title}</FieldLabel>
                      <FieldDescription id={\`\${id}-\${option.value}-description\`}>{option.description}</FieldDescription>
                    </FieldContent>
                  </Field>
                ))}
              </RadioGroup>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const Fieldset = {
  name: 'fieldset',
  render: function Render() {
    const id = useId();

    return (
      <FieldSet>
        <FieldLegend variant="label">Content availability</FieldLegend>
        <FieldDescription>You can change it later in the settings.</FieldDescription>
        <RadioGroup name="availability" defaultValue="central">
          {OPTIONS.map((option) => (
            <Field key={option.value} orientation="horizontal">
              <RadioGroupItem value={option.value} id={`${id}-${option.value}`} />
              <FieldLabel htmlFor={`${id}-${option.value}`}>{option.title}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import {
            Field,
            FieldDescription,
            FieldLabel,
            FieldLegend,
            FieldSet,
            RadioGroup,
            RadioGroupItem,
          } from '@strapi/design-system/next';

          ${OPTIONS_CODE}

          export const AvailabilityFieldset = () => {
            const id = useId();

            return (
              <FieldSet>
                <FieldLegend variant="label">Content availability</FieldLegend>
                <FieldDescription>You can change it later in the settings.</FieldDescription>
                <RadioGroup name="availability" defaultValue="central">
                  {options.map((option) => (
                    <Field key={option.value} orientation="horizontal">
                      <RadioGroupItem value={option.value} id={\`\${id}-\${option.value}\`} />
                      <FieldLabel htmlFor={\`\${id}-\${option.value}\`}>{option.title}</FieldLabel>
                    </Field>
                  ))}
                </RadioGroup>
              </FieldSet>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const DisabledItem = {
  name: 'disabled item',
  render: function Render() {
    const id = useId();

    return (
      <RadioGroup aria-label="Content availability" defaultValue="central">
        {OPTIONS.map((option) => {
          const disabled = option.value === 'private';

          return (
            <Field key={option.value} orientation="horizontal" data-disabled={disabled}>
              <RadioGroupItem value={option.value} id={`${id}-${option.value}`} disabled={disabled} />
              <FieldLabel htmlFor={`${id}-${option.value}`}>{option.title}</FieldLabel>
            </Field>
          );
        })}
      </RadioGroup>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import { Field, FieldLabel, RadioGroup, RadioGroupItem } from '@strapi/design-system/next';

          ${OPTIONS_CODE}

          export const AvailabilityRadioGroup = () => {
            const id = useId();

            return (
              <RadioGroup aria-label="Content availability" defaultValue="central">
                {options.map((option) => {
                  const disabled = option.value === 'private';

                  return (
                    <Field key={option.value} orientation="horizontal" data-disabled={disabled}>
                      <RadioGroupItem value={option.value} id={\`\${id}-\${option.value}\`} disabled={disabled} />
                      <FieldLabel htmlFor={\`\${id}-\${option.value}\`}>{option.title}</FieldLabel>
                    </Field>
                  );
                })}
              </RadioGroup>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const Invalid = {
  name: 'invalid',
  render: function Render() {
    const id = useId();

    return (
      <FieldSet>
        <FieldLegend variant="label">Content availability</FieldLegend>
        <RadioGroup name="availability" aria-describedby={`${id}-error`}>
          {OPTIONS.map((option) => (
            <Field key={option.value} orientation="horizontal" data-invalid>
              <RadioGroupItem value={option.value} id={`${id}-${option.value}`} aria-invalid />
              <FieldLabel htmlFor={`${id}-${option.value}`}>{option.title}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
        <FieldError id={`${id}-error`}>Pick where the documents are available.</FieldError>
      </FieldSet>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import {
            Field,
            FieldError,
            FieldLabel,
            FieldLegend,
            FieldSet,
            RadioGroup,
            RadioGroupItem,
          } from '@strapi/design-system/next';

          ${OPTIONS_CODE}

          export const AvailabilityFieldset = () => {
            const id = useId();

            return (
              <FieldSet>
                <FieldLegend variant="label">Content availability</FieldLegend>
                <RadioGroup name="availability" aria-describedby={\`\${id}-error\`}>
                  {options.map((option) => (
                    <Field key={option.value} orientation="horizontal" data-invalid>
                      <RadioGroupItem value={option.value} id={\`\${id}-\${option.value}\`} aria-invalid />
                      <FieldLabel htmlFor={\`\${id}-\${option.value}\`}>{option.title}</FieldLabel>
                    </Field>
                  ))}
                </RadioGroup>
                <FieldError id={\`\${id}-error\`}>Pick where the documents are available.</FieldError>
              </FieldSet>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const ChoiceCards = {
  name: 'choice cards',
  render: function Render() {
    const id = useId();

    return (
      <RadioGroup aria-label="Content availability" defaultValue="central">
        {OPTIONS.map((option) => (
          <FieldLabel key={option.value} htmlFor={`${id}-${option.value}`}>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{option.title}</FieldTitle>
                <FieldDescription>{option.description}</FieldDescription>
              </FieldContent>
              <RadioGroupItem value={option.value} id={`${id}-${option.value}`} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import {
            Field,
            FieldContent,
            FieldDescription,
            FieldLabel,
            FieldTitle,
            RadioGroup,
            RadioGroupItem,
          } from '@strapi/design-system/next';

          ${OPTIONS_CODE}

          export const AvailabilityCards = () => {
            const id = useId();

            return (
              <RadioGroup aria-label="Content availability" defaultValue="central">
                {options.map((option) => (
                  <FieldLabel key={option.value} htmlFor={\`\${id}-\${option.value}\`}>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>{option.title}</FieldTitle>
                        <FieldDescription>{option.description}</FieldDescription>
                      </FieldContent>
                      <RadioGroupItem value={option.value} id={\`\${id}-\${option.value}\`} />
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
            );
          };
        `,
      },
    },
  },
} satisfies Story;
