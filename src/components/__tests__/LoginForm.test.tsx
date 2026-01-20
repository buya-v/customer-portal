import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginForm } from '../modules/LoginForm';

// Mock the store
const mockLogin = vi.fn();
vi.mock('../../store/useStore', () => ({
  useStore: (selector: any) => {
    const state = {
      login: mockLogin,
    };
    return selector(state);
  },
}));

describe('LoginForm', () => {
  it('renders login form correctly', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('validates email input', () => {
    render(<LoginForm />);
    const emailInput = screen.getByLabelText(/email address/i) as HTMLInputElement;
    expect(emailInput.required).toBe(true);
    expect(emailInput.type).toBe('email');
  });

  it('calls login function on form submission', async () => {
    render(<LoginForm />);
    
    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /sign in/i });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    
    fireEvent.click(submitButton);

    // Wait for the async timeout in the component
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@example.com');
    }, { timeout: 1500 });
  });
});