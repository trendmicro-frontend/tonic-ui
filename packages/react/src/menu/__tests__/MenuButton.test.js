import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@tonic-ui/react/test-utils/render';
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from '@tonic-ui/react/src';

describe('MenuButton', () => {
  const TestComponent = ({ buttonRef, menuProps, ...props }) => (
    <Menu {...menuProps}>
      <MenuButton
        ref={buttonRef}
        data-testid="button"
        variant="secondary"
        {...props}
      >
        Open
      </MenuButton>
      <MenuList data-testid="menu-list">
        <MenuItem>Menu item 1</MenuItem>
        <MenuItem>Menu item 2</MenuItem>
      </MenuList>
    </Menu>
  );

  it('should forward a ref object to the button element', () => {
    const ref = React.createRef();
    render(<TestComponent buttonRef={ref} />);

    expect(ref.current).toBe(screen.getByTestId('button'));
    expect(ref.current.tagName).toBe('BUTTON');
  });

  it('should call a callback ref with the button element', () => {
    const ref = jest.fn();
    render(<TestComponent buttonRef={ref} />);

    expect(ref).toHaveBeenCalledWith(screen.getByTestId('button'));
  });

  it('should focus the button through the forwarded ref', () => {
    const ref = React.createRef();
    render(<TestComponent buttonRef={ref} />);

    ref.current.focus();

    expect(screen.getByTestId('button')).toHaveFocus();
  });

  it('should open and close the menu and return focus to the button when a ref is given', async () => {
    const user = userEvent.setup();
    const ref = React.createRef();
    render(<TestComponent buttonRef={ref} menuProps={{ returnFocusOnClose: true }} />);

    const button = screen.getByTestId('button');
    expect(ref.current).toBe(button);

    // Open the menu
    await user.click(button);

    // Wait for the menu list to have focus
    await waitFor(() => {
      expect(screen.getByTestId('menu-list')).toHaveFocus();
    });

    // The menu is still labelled by the toggle
    expect(screen.getByRole('menu')).toHaveAttribute('aria-labelledby', button.id);

    // Close the menu
    await user.keyboard('[Escape]');

    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    // The internal toggle ref still works, so focus returns to the button
    await waitFor(() => {
      expect(button).toHaveFocus();
    });
    expect(ref.current).toBe(button);
  });
});
