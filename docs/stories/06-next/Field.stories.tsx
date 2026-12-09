import { useId } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
  Textarea,
} from '@strapi/design-system/next';
import { default as outdent } from 'outdent';

const meta: Meta<typeof Field> = {
  title: 'Next/Field',
  component: Field,
  // The field fills the width of its parent
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '40rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal', 'responsive'],
      description:
        'Where the label goes. `vertical` puts it above the control, `horizontal` beside it, and `responsive` beside it when the `FieldGroup` is wide enough.',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Field>;

export const Base = {
  name: 'base',
  render: function Render(args) {
    const id = useId();

    return (
      <Field {...args}>
        <FieldLabel htmlFor={`${id}-title`}>Title</FieldLabel>
        <Input id={`${id}-title`} placeholder="My first article" aria-describedby={`${id}-description`} />
        <FieldDescription id={`${id}-description`}>The title shows in the list of articles.</FieldDescription>
      </Field>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import { Field, FieldDescription, FieldLabel, Input } from '@strapi/design-system/next';

          export const TitleField = () => {
            const id = useId();

            return (
              <Field>
                <FieldLabel htmlFor={\`\${id}-title\`}>Title</FieldLabel>
                <Input id={\`\${id}-title\`} placeholder="My first article" aria-describedby={\`\${id}-description\`} />
                <FieldDescription id={\`\${id}-description\`}>The title shows in the list of articles.</FieldDescription>
              </Field>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const Invalid = {
  name: 'invalid',
  render: function Render(args) {
    const id = useId();

    return (
      <Field {...args} data-invalid>
        <FieldLabel htmlFor={`${id}-slug`}>Slug</FieldLabel>
        <Input id={`${id}-slug`} defaultValue="My article" aria-invalid aria-describedby={`${id}-error`} />
        <FieldError
          id={`${id}-error`}
          errors={[
            { message: 'Use lowercase letters, numbers and dashes only.' },
            { message: 'Another article already uses this slug.' },
          ]}
        />
      </Field>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import { Field, FieldError, FieldLabel, Input } from '@strapi/design-system/next';

          export const SlugField = () => {
            const id = useId();

            return (
              <Field data-invalid>
                <FieldLabel htmlFor={\`\${id}-slug\`}>Slug</FieldLabel>
                <Input id={\`\${id}-slug\`} defaultValue="My article" aria-invalid aria-describedby={\`\${id}-error\`} />
                <FieldError
                  id={\`\${id}-error\`}
                  errors={[
                    { message: 'Use lowercase letters, numbers and dashes only.' },
                    { message: 'Another article already uses this slug.' },
                  ]}
                />
              </Field>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const Fieldset = {
  name: 'fieldset',
  argTypes: { orientation: { control: false } },
  render: function Render() {
    const id = useId();

    return (
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Author</FieldLegend>
          <FieldDescription>Readers see these details under each article.</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
              <Input id={`${id}-name`} autoComplete="name" />
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-bio`}>Bio</FieldLabel>
              <Textarea id={`${id}-bio`} />
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Contact</FieldLegend>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
              <Input id={`${id}-email`} type="email" autoComplete="email" />
            </Field>
          </FieldGroup>
        </FieldSet>
      </FieldGroup>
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
            FieldGroup,
            FieldLabel,
            FieldLegend,
            FieldSeparator,
            FieldSet,
            Input,
            Textarea,
          } from '@strapi/design-system/next';

          export const AuthorForm = () => {
            const id = useId();

            return (
              <FieldGroup>
                <FieldSet>
                  <FieldLegend>Author</FieldLegend>
                  <FieldDescription>Readers see these details under each article.</FieldDescription>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor={\`\${id}-name\`}>Name</FieldLabel>
                      <Input id={\`\${id}-name\`} autoComplete="name" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor={\`\${id}-bio\`}>Bio</FieldLabel>
                      <Textarea id={\`\${id}-bio\`} />
                    </Field>
                  </FieldGroup>
                </FieldSet>
                <FieldSeparator />
                <FieldSet>
                  <FieldLegend>Contact</FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor={\`\${id}-email\`}>Email</FieldLabel>
                      <Input id={\`\${id}-email\`} type="email" autoComplete="email" />
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </FieldGroup>
            );
          };
        `,
      },
    },
  },
} satisfies Story;
