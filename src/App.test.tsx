import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { CartProvider } from './context/CartContext';

const cartHeading = () => screen.getByRole('heading', { level: 2, name: /your cart/i });
const cart = () => cartHeading().closest('section')!;
const addButton = (name: string) =>
  screen.getByRole('button', { name: new RegExp(`add to cart.*${name}`, 'i') });

describe('App (keyboard flows)', () => {
  it('starts with an empty cart', () => {
    render(<App />, { wrapper: CartProvider });
    expect(cartHeading()).toHaveTextContent('Your Cart (0)');
    expect(screen.getByText('Your added items will appear here')).toBeInTheDocument();
  });

  it('adds an item with the keyboard and moves focus to the stepper', async () => {
    const user = userEvent.setup();
    render(<App />, { wrapper: CartProvider });
    addButton('Waffle with Berries').focus();
    await user.keyboard('{Enter}');

    const plus = screen.getByRole('button', { name: 'Increase quantity of Waffle with Berries' });
    expect(plus).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(cartHeading()).toHaveTextContent('Your Cart (2)');
    expect(within(cart()).getAllByText('$13.00')).toHaveLength(2); // line total and order total
    expect(screen.getByRole('status')).toHaveTextContent('Waffle with Berries, quantity 2.');
  });

  it('returns focus to Add to Cart when the quantity drops to 0', async () => {
    const user = userEvent.setup();
    render(<App />, { wrapper: CartProvider });
    await user.click(addButton('Pistachio Baklava'));
    await user.click(
      screen.getByRole('button', { name: 'Decrease quantity of Pistachio Baklava' }),
    );

    expect(addButton('Pistachio Baklava')).toHaveFocus();
    expect(cartHeading()).toHaveTextContent('Your Cart (0)');
  });

  it('removes a line and focuses the next remove button, then the heading', async () => {
    const user = userEvent.setup();
    render(<App />, { wrapper: CartProvider });
    await user.click(addButton('Classic Tiramisu'));
    await user.click(addButton('Lemon Meringue Pie'));

    await user.click(screen.getByRole('button', { name: 'Remove Classic Tiramisu from cart' }));
    expect(
      screen.getByRole('button', { name: 'Remove Lemon Meringue Pie from cart' }),
    ).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(cartHeading()).toHaveFocus();
    expect(cartHeading()).toHaveTextContent('Your Cart (0)');
  });

  it('confirms the order and starts a new one', async () => {
    const user = userEvent.setup();
    render(<App />, { wrapper: CartProvider });
    await user.click(addButton('Red Velvet Cake'));
    await user.click(screen.getByRole('button', { name: 'Increase quantity of Red Velvet Cake' }));
    await user.click(screen.getByRole('button', { name: 'Confirm Order' }));

    const dialog = screen.getByRole('dialog', { name: 'Order Confirmed' });
    expect(within(dialog).getByText('2x')).toBeInTheDocument();
    expect(within(dialog).getAllByText('$9.00')).toHaveLength(2); // line total and order total

    // The page must not be inert any more when the heading takes focus
    const heading = screen.getByRole('heading', { level: 1, name: 'Desserts' });
    let dialogOpenOnFocus: boolean | undefined;
    heading.addEventListener('focus', () => {
      dialogOpenOnFocus = (dialog as HTMLDialogElement).open;
    });
    await user.click(within(dialog).getByRole('button', { name: 'Start New Order' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(cartHeading()).toHaveTextContent('Your Cart (0)');
    expect(heading).toHaveFocus();
    expect(dialogOpenOnFocus).toBe(false);
  });
});
