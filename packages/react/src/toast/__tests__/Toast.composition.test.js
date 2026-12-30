import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@tonic-ui/react/test-utils/render';
import { Toast, ToastCloseButton, ToastContent, ToastDescription, ToastIcon, ToastTitle } from '@tonic-ui/react/src';
import React from 'react';

describe('Toast composition', () => {
  it('does not create implicit children or close controls', () => {
    render(
      <Toast data-testid="notice" status="info" onClose={jest.fn()}>
        Message
      </Toast>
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
      <Toast status="info" onClose={close}>
        <ToastIcon />
        <ToastContent>
          <ToastTitle>Title</ToastTitle>
          <ToastDescription>Message</ToastDescription>
          <button type="button" onClick={action}>Action</button>
        </ToastContent>
        <ToastCloseButton data-testid="close">X</ToastCloseButton>
      </Toast>
    );
    const notice = container.querySelector('[data-tonic="Toast"]');
    expect(Array.from(notice.children, node => node.getAttribute('data-tonic'))).toEqual(['ToastIcon', 'ToastContent', 'ToastCloseButton']);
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
      <Toast onClose={close}>
        <ToastCloseButton onClick={(event) => event.preventDefault()} />
      </Toast>
    );
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(close).not.toHaveBeenCalled();
  });
});
