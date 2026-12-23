import { screen, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@tonic-ui/react/test-utils/render';
import { Alert, Collapse, AlertIcon, AlertCloseButton, AlertDescription } from '@tonic-ui/react/src';
import { useToggle } from '@tonic-ui/react-hooks';
import { callEventHandlers, transitionDuration } from '@tonic-ui/utils';
import React from 'react';

describe('Alert', () => {
  it.each(['banner', 'surface', 'subtle'])('keeps the %s close button in the flex layout', variant => {
    render(
      <Alert variant={variant}>
        <AlertIcon />
        <AlertDescription>Message</AlertDescription>
        <AlertCloseButton />
      </Alert>
    );
    expect(screen.getByRole('button')).not.toHaveStyleRule('position', 'absolute');
  });

  it('should render correctly', async () => {
    const user = userEvent.setup();
    const message = 'This is an alert message';
    const handleClose = jest.fn();

    const TestComponent = ({ onClose }) => {
      const [isOpen, toggle] = useToggle(true);
      return (
        <Collapse in={isOpen} unmountOnExit>
          <Alert
            variant="banner"
            status="success"
            onClose={callEventHandlers(() => toggle(false), onClose)}
            data-testid="alert"
          >
            <AlertIcon />
            <AlertDescription>{message}</AlertDescription>
            <AlertCloseButton />
          </Alert>
        </Collapse>
      );
    };

    const { asFragment } = render(<TestComponent onClose={handleClose} />);

    const alertElement = screen.getByTestId('alert');
    expect(alertElement).toBeInTheDocument();
    expect(alertElement).toHaveTextContent(message);
    expect(asFragment()).toMatchSnapshot();

    const closeButton = screen.getByRole('button');
    await user.click(closeButton);
    expect(handleClose).toHaveBeenCalledTimes(1);

    await waitForElementToBeRemoved(() => screen.getByTestId('alert'), {
      timeout: transitionDuration.standard + 100, // see "transitions/Collapse.js"
    });
  });

  describe('variants', () => {
    const severities = ['success', 'info', 'warning', 'error'];
    const variants = ['banner', 'surface', 'subtle'];

    variants.forEach((variant) => {
      severities.forEach((severity) => {
        it(`should render ${variant} variant with ${severity} severity`, () => {
          const { asFragment } = render(
            <Alert variant={variant} status={severity}>
              <AlertIcon />
              <AlertDescription>This is a {severity} alert</AlertDescription>
            </Alert>
          );
          expect(asFragment()).toMatchSnapshot();
        });
      });
    });
  });
});
