import { type ComponentProps, useId } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  Dialog,
  DialogBody,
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
      description: 'If true, the Dialog shows a close (X) button in the header.',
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
        </DialogHeader>
        <DialogBody>
          <DialogDescription>Anyone with the link can read the article.</DialogDescription>
        </DialogBody>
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
            DialogBody,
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
                </DialogHeader>
                <DialogBody>
                  <DialogDescription>Anyone with the link can read the article.</DialogDescription>
                </DialogBody>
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
        </DialogHeader>
        <DialogBody>
          <DialogDescription>The space and all its entries go away. You cannot undo this action.</DialogDescription>
        </DialogBody>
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
            DialogBody,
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
                </DialogHeader>
                <DialogBody>
                  <DialogDescription>The space and all its entries go away. You cannot undo this action.</DialogDescription>
                </DialogBody>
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
          </DialogHeader>
          <DialogBody>
            <DialogDescription>The new name shows in the list of spaces.</DialogDescription>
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
          </DialogBody>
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
            DialogBody,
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
                  </DialogHeader>
                  <DialogBody>
                    <DialogDescription>The new name shows in the list of spaces.</DialogDescription>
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
                  </DialogBody>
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
        </DialogHeader>
        <DialogBody>
          <DialogDescription>Everyone can read the article once it is published.</DialogDescription>
        </DialogBody>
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
            DialogBody,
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
                </DialogHeader>
                <DialogBody>
                  <DialogDescription>Everyone can read the article once it is published.</DialogDescription>
                </DialogBody>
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
