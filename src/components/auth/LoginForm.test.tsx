import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginForm } from './LoginForm';

// Mock the store
const mockLogin = vi.fn();
vi.mock('../../store/useStore', () => ({
  useStore: (selector: any) => selector({
    login: mockLogin
  })
}));

describe('LoginForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders login form elements', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
  });

  it('allows user input', async () => {
    const user = { email: 'test@example.com', password: 'password123' };
    render(<LoginForm />);
    
    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/Password/i);

    fireEvent.change(emailInput, { target: { value: user.email } });
    fireEvent.change(passwordInput, { target: { value: user.password } });

    expect(emailInput).toHaveValue(user.email);
    expect(passwordInput).toHaveValue(user.password);
  });

  it('submits form with valid data', async () => {
    render(<LoginForm />);
    
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'a@b.com' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: '123' } });
    
    const submitBtn = screen.getByRole('button', { name: /Sign In/i });
    fireEvent.click(submitBtn);

    // Button should show loading state
    expect(screen.queryByText('Sign In')).not.toBeInTheDocument();
    
    // Wait for mock login
    await waitFor(() => {
        expect(mockLogin).toHaveBeenCalled();
    }, { timeout: 1000 });
  });
});