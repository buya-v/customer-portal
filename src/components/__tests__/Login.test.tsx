import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Login } from '../Login';
import { vi } from 'vitest';

// Mock store
const mockLogin = vi.fn();
vi.mock('../../store/store', () => ({
  useStore: () => ({
    login: mockLogin,
    isLoading: false,
    error: null
  })
}));

describe('Login Component', () => {
  it('renders login form elements', () => {
    render(<Login />);
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
  });

  it('handles user input', () => {
    render(<Login />);
    const input = screen.getByLabelText(/Email Address/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'test@example.com' } });
    expect(input.value).toBe('test@example.com');
  });

  it('submits form with email', async () => {
    render(<Login />);
    const input = screen.getByLabelText(/Email Address/i);
    fireEvent.change(input, { target: { value: 'test@example.com' } });
    
    fireEvent.click(screen.getByRole('button'));
    
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@example.com');
    });
  });

  it('displays error message from store', () => {
    // Override mock for this test
    vi.mocked(require('../../store/store').useStore).mockImplementation(() => ({
      login: mockLogin,
      isLoading: false,
      error: 'Invalid credential'
    }));

    render(<Login />);
    expect(screen.getByText('Invalid credential')).toBeInTheDocument();
  });
});