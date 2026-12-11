import { type ComponentProps, useId } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
} from '@strapi/design-system/next';
import { outdent } from 'outdent';

type DialogContentArgs = ComponentProps<typeof DialogContent>;

const meta: Meta<DialogContentArgs> = {
  title: 'Next/Dialog',
  component: DialogContent,
  args: {
    showCloseButton: true,
    closeLabel: 'Close',
  },
  argTypes: {
    showCloseButton: {
      description: 'If true, the Dialog shows a close (X) button in its top right corner.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    closeLabel: {
      control: 'text',
      description: 'The name of the close button, for a screen reader. Required when `showCloseButton` is not false.',
    },
  },
};

export default meta;

type Story = StoryObj<DialogContentArgs>;

export const Base = {
  name: 'base',
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Share</DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Share the article</DialogTitle>
          <DialogDescription>Anyone with the link can read the article.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button>Copy the link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  parameters: {
    docs: {
      source: {
        code: outdent`
          import {
            Button,
            Dialog,
            DialogClose,
            DialogContent,
            DialogDescription,
            DialogFooter,
            DialogHeader,
            DialogTitle,
            DialogTrigger,
          } from '@strapi/design-system/next';

          export const ShareDialog = () => (
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>Share</DialogTrigger>
              <DialogContent closeLabel="Close">
                <DialogHeader>
                  <DialogTitle>Share the article</DialogTitle>
                  <DialogDescription>Anyone with the link can read the article.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                  <Button>Copy the link</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );
        `,
      },
    },
  },
} satisfies Story;

export const Destructive = {
  name: 'destructive',
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>Delete</DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Delete the space?</DialogTitle>
          <DialogDescription>The space and all its entries go away. You cannot undo this action.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  parameters: {
    docs: {
      source: {
        code: outdent`
          import {
            Button,
            Dialog,
            DialogClose,
            DialogContent,
            DialogDescription,
            DialogFooter,
            DialogHeader,
            DialogTitle,
            DialogTrigger,
          } from '@strapi/design-system/next';

          export const DeleteSpaceDialog = () => (
            <Dialog>
              <DialogTrigger render={<Button variant="destructive" />}>Delete</DialogTrigger>
              <DialogContent closeLabel="Close">
                <DialogHeader>
                  <DialogTitle>Delete the space?</DialogTitle>
                  <DialogDescription>The space and all its entries go away. You cannot undo this action.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                  <Button variant="destructive">Delete</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );
        `,
      },
    },
  },
} satisfies Story;

export const WithForm = {
  name: 'with form',
  render: function Render(args) {
    const id = useId();

    return (
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
        <DialogContent {...args}>
          <DialogHeader>
            <DialogTitle>Rename the space</DialogTitle>
            <DialogDescription>The new name shows in the list of spaces.</DialogDescription>
          </DialogHeader>
          <form
            id={`${id}-form`}
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <Field>
              <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
              <Input id={`${id}-name`} name="name" defaultValue="Marketing" />
            </Field>
          </form>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit" form={`${id}-form`}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
  parameters: {
    docs: {
      source: {
        code: outdent`
          import { useId } from 'react';

          import {
            Button,
            Dialog,
            DialogClose,
            DialogContent,
            DialogDescription,
            DialogFooter,
            DialogHeader,
            DialogTitle,
            DialogTrigger,
            Field,
            FieldLabel,
            Input,
          } from '@strapi/design-system/next';

          export const RenameSpaceDialog = () => {
            const id = useId();

            return (
              <Dialog>
                <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
                <DialogContent closeLabel="Close">
                  <DialogHeader>
                    <DialogTitle>Rename the space</DialogTitle>
                    <DialogDescription>The new name shows in the list of spaces.</DialogDescription>
                  </DialogHeader>
                  <form
                    id={\`\${id}-form\`}
                    onSubmit={(event) => {
                      event.preventDefault();
                    }}
                  >
                    <Field>
                      <FieldLabel htmlFor={\`\${id}-name\`}>Name</FieldLabel>
                      <Input id={\`\${id}-name\`} name="name" defaultValue="Marketing" />
                    </Field>
                  </form>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                    <Button type="submit" form={\`\${id}-form\`}>
                      Save
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            );
          };
        `,
      },
    },
  },
} satisfies Story;

export const WithoutCloseButton = {
  name: 'without close button',
  args: {
    showCloseButton: false,
  },
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Publish</DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Publish the article?</DialogTitle>
          <DialogDescription>Everyone can read the article once it is published.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button>Publish</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  parameters: {
    docs: {
      source: {
        code: outdent`
          import {
            Button,
            Dialog,
            DialogClose,
            DialogContent,
            DialogDescription,
            DialogFooter,
            DialogHeader,
            DialogTitle,
            DialogTrigger,
          } from '@strapi/design-system/next';

          export const PublishDialog = () => (
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>Publish</DialogTrigger>
              <DialogContent showCloseButton={false}>
                <DialogHeader>
                  <DialogTitle>Publish the article?</DialogTitle>
                  <DialogDescription>Everyone can read the article once it is published.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                  <Button>Publish</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );
        `,
      },
    },
  },
} satisfies Story;
