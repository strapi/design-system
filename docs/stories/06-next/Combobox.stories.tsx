import { useId, useState } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from '@strapi/design-system';
import {
  Button,
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from '@strapi/design-system/next';
import { default as outdent } from 'outdent';

const FRUITS = [
  'Apple',
  'Banana',
  'Blueberry',
  'Cherry',
  'Dragon fruit from the night market, picked ripe and sold the same morning',
  'Grape',
  'Kiwi',
  'Lemon',
  'Mango',
  'Orange',
  'Peach',
  'Pear',
  'Pineapple',
  'Strawberry',
  'Watermelon',
];

const PRODUCE = [
  { value: 'Fruits', items: ['Apple', 'Banana', 'Cherry'] },
  { value: 'Vegetables', items: ['Carrot', 'Leek', 'Potato'] },
];

// The snippets declare the same items as the stories
const FRUITS_CODE = `const fruits = [\n${FRUITS.map((fruit) => `  '${fruit}',`).join('\n')}\n];`;

const PRODUCE_CODE = `const produce = [\n${PRODUCE.map(
  ({ value, items }) => `  { value: '${value}', items: [${items.map((item) => `'${item}'`).join(', ')}] },`,
).join('\n')}\n];`;

const meta: Meta<typeof Combobox> = {
  title: 'Next/Combobox',
  component: Combobox,
  // The field fills the width of its parent
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '32rem' }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Combobox items={FRUITS}>
      <ComboboxInput
        aria-label="Fruit"
        placeholder="Pick a fruit"
        triggerLabel="Show the fruits"
        showClear
        clearLabel="Clear the fruit"
      />
      <ComboboxContent>
        <ComboboxEmpty>No fruit found</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
};

export default meta;

type Story = StoryObj<typeof Combobox>;

export const Base = {
  name: 'base',
  parameters: {
    docs: {
      source: {
        code: outdent`
          import {
            Combobox,
            ComboboxContent,
            ComboboxEmpty,
            ComboboxInput,
            ComboboxItem,
            ComboboxList,
          } from '@strapi/design-system/next';

          ${FRUITS_CODE}

          export const FruitCombobox = () => (
            <Combobox items={fruits}>
              <ComboboxInput
                aria-label="Fruit"
                placeholder="Pick a fruit"
                triggerLabel="Show the fruits"
                showClear
                clearLabel="Clear the fruit"
              />
              <ComboboxContent>
                <ComboboxEmpty>No fruit found</ComboboxEmpty>
                <ComboboxList>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          );
        `,
      },
    },
  },
} satisfies Story;

export const Invalid = {
  name: 'invalid',
  render: function Render() {
    const errorId = useId();

    return (
      <Combobox items={FRUITS}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <ComboboxInput
            aria-label="Fruit"
            placeholder="Pick a fruit"
            triggerLabel="Show the fruits"
            showClear
            clearLabel="Clear the fruit"
            aria-invalid
            aria-describedby={errorId}
          />
          <Typography id={errorId} variant="pi" textColor="danger600">
            Pick a fruit from the list
          </Typography>
        </div>
        <ComboboxContent>
          <ComboboxEmpty>No fruit found</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import { Typography } from '@strapi/design-system';
          import {
            Combobox,
            ComboboxContent,
            ComboboxEmpty,
            ComboboxInput,
            ComboboxItem,
            ComboboxList,
          } from '@strapi/design-system/next';

          ${FRUITS_CODE}

          export const InvalidFruitCombobox = () => {
            const errorId = useId();

            return (
              <Combobox items={fruits}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <ComboboxInput
                    aria-label="Fruit"
                    placeholder="Pick a fruit"
                    triggerLabel="Show the fruits"
                    showClear
                    clearLabel="Clear the fruit"
                    aria-invalid
                    aria-describedby={errorId}
                  />
                  <Typography id={errorId} variant="pi" textColor="danger600">
                    Pick a fruit from the list
                  </Typography>
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>No fruit found</ComboboxEmpty>
                  <ComboboxList>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const Disabled = {
  name: 'disabled',
  render: () => (
    <Combobox items={FRUITS} disabled>
      <ComboboxInput
        aria-label="Fruit"
        placeholder="Pick a fruit"
        triggerLabel="Show the fruits"
        showClear
        clearLabel="Clear the fruit"
      />
      <ComboboxContent>
        <ComboboxEmpty>No fruit found</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  parameters: {
    docs: {
      source: {
        code: outdent`
          import {
            Combobox,
            ComboboxContent,
            ComboboxEmpty,
            ComboboxInput,
            ComboboxItem,
            ComboboxList,
          } from '@strapi/design-system/next';

          ${FRUITS_CODE}

          export const DisabledFruitCombobox = () => (
            <Combobox items={fruits} disabled>
              <ComboboxInput
                aria-label="Fruit"
                placeholder="Pick a fruit"
                triggerLabel="Show the fruits"
                showClear
                clearLabel="Clear the fruit"
              />
              <ComboboxContent>
                <ComboboxEmpty>No fruit found</ComboboxEmpty>
                <ComboboxList>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          );
        `,
      },
    },
  },
} satisfies Story;

export const Multiple = {
  name: 'multiple',
  render: function Render() {
    const [value, setValue] = useState<string[]>([
      'Apple',
      'Dragon fruit from the night market, picked ripe and sold the same morning',
    ]);
    const anchor = useComboboxAnchor();
    const hintId = useId();

    return (
      <Combobox items={FRUITS} multiple value={value} onValueChange={setValue}>
        <ComboboxChips ref={anchor} aria-label="Selected fruits">
          {value.map((item) => (
            <ComboboxChip key={item} removeLabel={`Remove ${item}`}>
              {item}
            </ComboboxChip>
          ))}
          <ComboboxChipsInput
            aria-label="Fruits"
            aria-describedby={hintId}
            placeholder={value.length ? '' : 'Pick fruits'}
          />
        </ComboboxChips>
        <Typography id={hintId} variant="pi" textColor="neutral600">
          Use the left arrow to move to the selected fruits, and Delete to remove one.
        </Typography>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No fruit found</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId, useState } from 'react';

          import { Typography } from '@strapi/design-system';
          import {
            Combobox,
            ComboboxChip,
            ComboboxChips,
            ComboboxChipsInput,
            ComboboxContent,
            ComboboxEmpty,
            ComboboxItem,
            ComboboxList,
            useComboboxAnchor,
          } from '@strapi/design-system/next';

          ${FRUITS_CODE}

          export const FruitsCombobox = () => {
            const [value, setValue] = useState<string[]>([
              'Apple',
              'Dragon fruit from the night market, picked ripe and sold the same morning',
            ]);
            const anchor = useComboboxAnchor();
            const hintId = useId();

            return (
              <Combobox items={fruits} multiple value={value} onValueChange={setValue}>
                <ComboboxChips ref={anchor} aria-label="Selected fruits">
                  {value.map((item) => (
                    <ComboboxChip key={item} removeLabel={\`Remove \${item}\`}>
                      {item}
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput
                    aria-label="Fruits"
                    aria-describedby={hintId}
                    placeholder={value.length ? '' : 'Pick fruits'}
                  />
                </ComboboxChips>
                <Typography id={hintId} variant="pi" textColor="neutral600">
                  Use the left arrow to move to the selected fruits, and Delete to remove one.
                </Typography>
                <ComboboxContent anchor={anchor}>
                  <ComboboxEmpty>No fruit found</ComboboxEmpty>
                  <ComboboxList>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const Groups = {
  name: 'groups',
  render: () => (
    <Combobox items={PRODUCE}>
      <ComboboxInput aria-label="Produce" placeholder="Pick a fruit or a vegetable" triggerLabel="Show the produce" />
      <ComboboxContent>
        <ComboboxEmpty>Nothing found</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof PRODUCE)[number], index: number) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
              {index < PRODUCE.length - 1 && <ComboboxSeparator />}
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  parameters: {
    docs: {
      source: {
        code: outdent`
          import {
            Combobox,
            ComboboxCollection,
            ComboboxContent,
            ComboboxEmpty,
            ComboboxGroup,
            ComboboxInput,
            ComboboxItem,
            ComboboxLabel,
            ComboboxList,
            ComboboxSeparator,
          } from '@strapi/design-system/next';

          ${PRODUCE_CODE}

          export const ProduceCombobox = () => (
            <Combobox items={produce}>
              <ComboboxInput aria-label="Produce" placeholder="Pick a fruit or a vegetable" triggerLabel="Show the produce" />
              <ComboboxContent>
                <ComboboxEmpty>Nothing found</ComboboxEmpty>
                <ComboboxList>
                  {(group: (typeof produce)[number], index: number) => (
                    <ComboboxGroup key={group.value} items={group.items}>
                      <ComboboxLabel>{group.value}</ComboboxLabel>
                      <ComboboxCollection>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxCollection>
                      {index < produce.length - 1 && <ComboboxSeparator />}
                    </ComboboxGroup>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          );
        `,
      },
    },
  },
} satisfies Story;

export const WithTrigger = {
  name: 'with a trigger',
  render: () => (
    <Combobox items={FRUITS} defaultValue="Apple">
      <ComboboxTrigger
        render={<Button variant="outline" />}
        aria-label="Fruit"
        // The popup opens anchored to the trigger and takes its width from it
        style={{ width: '32rem', justifyContent: 'space-between' }}
      >
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput aria-label="Search fruits" placeholder="Search" showTrigger={false} />
        <ComboboxEmpty>No fruit found</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  parameters: {
    docs: {
      source: {
        code: outdent`
          import {
            Button,
            Combobox,
            ComboboxContent,
            ComboboxEmpty,
            ComboboxInput,
            ComboboxItem,
            ComboboxList,
            ComboboxTrigger,
            ComboboxValue,
          } from '@strapi/design-system/next';

          ${FRUITS_CODE}

          export const FruitSelect = () => (
            <Combobox items={fruits} defaultValue="Apple">
              <ComboboxTrigger
                render={<Button variant="outline" />}
                aria-label="Fruit"
                // The popup opens anchored to the trigger and takes its width from it
                style={{ width: '32rem', justifyContent: 'space-between' }}
              >
                <ComboboxValue />
              </ComboboxTrigger>
              <ComboboxContent>
                <ComboboxInput aria-label="Search fruits" placeholder="Search" showTrigger={false} />
                <ComboboxEmpty>No fruit found</ComboboxEmpty>
                <ComboboxList>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          );
        `,
      },
    },
  },
} satisfies Story;
