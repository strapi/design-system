import { ResizeObserver } from '@juggle/resize-observer';

import 'jest-styled-components';

beforeAll(() => {
  global.ResizeObserver = ResizeObserver;

  class IntersectionObserver {
    // eslint-disable-next-line no-useless-constructor, no-empty-function
    constructor() {}

    observe() {}

    disconnect() {}
  }

  global.IntersectionObserver = IntersectionObserver;

  global.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  });

  /**
   * JSDOM doesn't implement PointerEvent so we need to mock our own implementation
   * Default to mouse left click interaction
   * https://github.com/radix-ui/primitives/issues/1822
   * https://github.com/jsdom/jsdom/pull/2666
   *
   * It extends MouseEvent because Base UI and user-event dispatch a click as a PointerEvent, and JSDOM runs input activation only for a MouseEvent
   */
  class MockPointerEvent extends MouseEvent {
    pointerType;

    constructor(type, props = {}) {
      super(type, props);
      this.pointerType = props.pointerType || 'mouse';
    }
  }

  window.PointerEvent = MockPointerEvent;
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
  window.HTMLElement.prototype.releasePointerCapture = jest.fn();
  window.HTMLElement.prototype.hasPointerCapture = jest.fn();
});
