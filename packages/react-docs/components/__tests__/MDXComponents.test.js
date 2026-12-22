import { matchers } from '@emotion/jest';
import { render } from '@testing-library/react';
import { TonicProvider } from '@tonic-ui/react';
import MDXComponents from '../MDXComponents';

jest.mock('../../config/sidebar-routes', () => ({
  routes: [{ title: 'Component API', routes: [] }],
}));
jest.mock('../CodeBlock', () => jest.fn());

expect.extend(matchers);

const InlineCode = MDXComponents.code;

it.each(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])('fits inline code to %s without vertical padding', (Heading) => {
  const { getByText } = render(
    <TonicProvider>
      <Heading>Apply styles with <InlineCode>sx</InlineCode></Heading>
      <p><InlineCode>Body</InlineCode></p>
    </TonicProvider>
  );
  const code = getByText('sx');
  const style = getComputedStyle(code);
  expect(code).toHaveStyleRule('font-size', 'inherit', { target: new RegExp(Heading + ' ') });
  expect(style.paddingLeft).toBe('0.2em');
  expect(style.paddingTop).toBe('0px');
  expect(style.paddingBottom).toBe('0px');
  expect(getComputedStyle(getByText('Body')).paddingTop).not.toBe('0px');
});
