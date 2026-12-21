import { render as renderHarness } from '@test/utils';

import { Button } from '../Button';

import { Tooltip, type TooltipProps } from './Tooltip';

const render = (props: Partial<TooltipProps> = {}) =>
  renderHarness(
    <Tooltip {...props}>
      <Button>My button</Button>
    </Tooltip>,
  );

describe('Tooltip', () => {
  it('should render and be accessible with a label', async () => {
    const { user, getByRole, findByRole } = render({
      label: 'My tooltip',
    });

    await user.hover(getByRole('button'));

    expect(await findByRole('tooltip', { name: 'My tooltip' })).toBeInTheDocument();
  });

  it('should render the label and not the description if both are provided', async () => {
    const { user, getByRole, findByRole, queryByRole } = render({
      label: 'My tooltip label',
      description: 'My tooltip description',
    });

    await user.hover(getByRole('button'));

    expect(await findByRole('tooltip', { name: 'My tooltip label' })).toBeInTheDocument();
    expect(queryByRole('tooltip', { name: 'My tooltip description' })).not.toBeInTheDocument();
  });

  it('should not render when the label is empty', async () => {
    const { user, getByRole, queryByRole } = render({
      label: '',
    });

    await user.hover(getByRole('button'));

    expect(queryByRole('tooltip', { name: 'My tooltip' })).not.toBeInTheDocument();
  });

  it('should stay closed when the trigger gets a focus that is not visible', async () => {
    const { user, getByRole, queryByRole } = render({
      label: 'My tooltip',
    });
    const button = getByRole('button');
    jest.spyOn(button, 'matches').mockImplementation((selector) => selector !== ':focus-visible');

    await user.tab();

    expect(button).toHaveFocus();
    expect(queryByRole('tooltip', { name: 'My tooltip' })).not.toBeInTheDocument();
  });

  it('should open when the trigger gets a visible focus', async () => {
    const { user, getByRole, findByRole } = render({
      label: 'My tooltip',
    });

    await user.tab();

    expect(getByRole('button')).toHaveFocus();
    expect(await findByRole('tooltip', { name: 'My tooltip' })).toBeInTheDocument();
  });

  it('should open on focus when the browser does not support :focus-visible', async () => {
    const { user, getByRole, findByRole } = render({
      label: 'My tooltip',
    });
    const button = getByRole('button');
    const matches = button.matches.bind(button);
    jest.spyOn(button, 'matches').mockImplementation((selector) => {
      if (selector === ':focus-visible') {
        throw new SyntaxError(`'${selector}' is not a valid selector`);
      }

      return matches(selector);
    });

    await user.tab();

    expect(await findByRole('tooltip', { name: 'My tooltip' })).toBeInTheDocument();
  });
});
