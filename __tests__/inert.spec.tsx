import { render } from '@testing-library/react';
import * as React from 'react';

import { hideOthers, inertOthers, supportsInert } from '../src';
import { getNearestAttribute } from './utils';

describe('inert', () => {
  it('supports in jsdom', () => {
    // not yet
    expect(supportsInert()).toBeFalsy();
  });

  it.each([true, false])('restores aria-hidden and inert independently (aria first: %s)', (ariaFirst) => {
    const parent = document.createElement('div');
    const target = parent.appendChild(document.createElement('div'));
    const sibling = parent.appendChild(document.createElement('div'));

    const undoAria = hideOthers(target, parent);
    const undoInert = inertOthers(target, parent);
    const [first, second] = ariaFirst ? [undoAria, undoInert] : [undoInert, undoAria];
    const [firstAttribute, secondAttribute] = ariaFirst ? ['aria-hidden', 'inert'] : ['inert', 'aria-hidden'];

    expect(sibling.getAttribute('aria-hidden')).toBe('true');
    expect(sibling.getAttribute('inert')).toBe('true');

    first();
    const afterFirst = [sibling.getAttribute(firstAttribute), sibling.getAttribute(secondAttribute)];
    second();

    expect(afterFirst).toEqual([null, 'true']);
    expect(sibling.hasAttribute('aria-hidden')).toBe(false);
    expect(sibling.hasAttribute('inert')).toBe(false);
  });

  it('handles inert', () => {
    const wrapper = render(
      <div>
        <div>
          <div id="to-be-hidden">hidden</div>
        </div>
        <div id="not-to-be-hidden">not-hidden</div>
      </div>
    );
    const root = wrapper.baseElement.firstElementChild!;

    const unhide = inertOthers(root.firstElementChild!.lastElementChild!, root as any);

    expect(getNearestAttribute(root.querySelector('#to-be-hidden')!, 'inert', { current: root })).toBe('true');
    expect(getNearestAttribute(root.querySelector('#not-to-be-hidden')!, 'inert', { current: root })).toBe(null);

    expect(wrapper.baseElement.innerHTML).toMatchInlineSnapshot(
      `"<div><div><div data-inert-ed=\\"true\\" inert=\\"true\\"><div id=\\"to-be-hidden\\">hidden</div></div><div id=\\"not-to-be-hidden\\">not-hidden</div></div></div>"`
    );

    unhide();
  });
});
