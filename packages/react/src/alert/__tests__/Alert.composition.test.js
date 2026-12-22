import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@tonic-ui/react/test-utils/render';
import { Alert, AlertCloseButton, AlertContent, AlertDescription, AlertIcon, AlertTitle } from '@tonic-ui/react/src';
import React from 'react';

describe('Alert composition', () => {
  it('does not create implicit children or close controls', () => {
    render(
      <Alert data-testid="notice" status="info" onClose={jest.fn()}>
        Message
      </Alert>
    );
    const notice = screen.getByTestId('notice');
    expect(notice.children).toHaveLength(0);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders the parts in supplied order and closes only when requested', async () => {
    const user = userEvent.setup();
    const close = jest.fn();
    const action = jest.fn();
    const { container } = render(
      <Alert status="info" onClose={close}>
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Title</AlertTitle>
          <AlertDescription>Message</AlertDescription>
          <button type="button" onClick={action}>Action</button>
        </AlertContent>
        <AlertCloseButton data-testid="close">X</AlertCloseButton>
      </Alert>
    );
    const notice = container.querySelector('[data-tonic="Alert"]');
    expect(Array.from(notice.children, node => node.getAttribute('data-tonic'))).toEqual(['AlertIcon', 'AlertContent', 'AlertCloseButton']);
    await user.click(screen.getByRole('button', { name: 'Action' }));
    expect(action).toHaveBeenCalledTimes(1);
    expect(close).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Close' })).toHaveTextContent('X');
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(close).toHaveBeenCalledTimes(1);
  });

  it('honors a prevented close event', async () => {
    const user = userEvent.setup();
    const close = jest.fn();
    render(
      <Alert onClose={close}>
        <AlertCloseButton onClick={(event) => event.preventDefault()} />
      </Alert>
    );
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(close).not.toHaveBeenCalled();
  });
});
