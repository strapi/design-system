import { render, screen } from '@test/utils';

// Jest resolves the server build, where `createGlobalStyle` injects nothing
jest.mock('styled-components', () => jest.requireActual('styled-components/dist/styled-components.browser.cjs.js'));

describe('GlobalStyle', () => {
  it('puts the focus outline on old DS elements but not on `/next` parts', async () => {
    const { user } = render(
      <>
        <button type="button">Old</button>
        <button type="button" data-slot="button">
          Next
        </button>
      </>,
    );

    await user.tab();
    expect(getComputedStyle(screen.getByRole('button', { name: 'Old' })).outline).toMatch(/^2px solid/);

    await user.tab();
    expect(getComputedStyle(screen.getByRole('button', { name: 'Next' })).outline).not.toMatch(/^2px solid/);
  });
});
