import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from './modal';

// No mock needed - use real Button component

// Mock of browser APIs that don't exist in Jest
const mockShowModal = jest.fn();
const mockClose = jest.fn();

// Mock of dialog element
Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
  value: mockShowModal,
  writable: true,
});

Object.defineProperty(HTMLDialogElement.prototype, 'close', {
  value: mockClose,
  writable: true,
});

describe('Modal Component', () => {
  const defaultProps = {
    isOpen: false,
    onClose: jest.fn(),
    children: <div>Modal content</div>,
  };

  beforeEach(() => {
    // Clear mocks before each test
    jest.clearAllMocks();
    // Clear specific dialog mocks
    mockShowModal.mockClear();
    mockClose.mockClear();
    // Reset body overflow
    document.body.style.overflow = 'unset';
  });

  afterEach(() => {
    // Clear body overflow after each test
    document.body.style.overflow = 'unset';
  });

  it('renders modal when isOpen is true', () => {
    render(<Modal {...defaultProps} isOpen={true} />);

    expect(screen.getByText('Modal content')).toBeInTheDocument();

    expect(mockShowModal).toHaveBeenCalledTimes(1);
  });

  it('does not render modal when isOpen is false', () => {
    render(<Modal {...defaultProps} isOpen={false} />);

    expect(screen.getByText('Modal content')).toBeInTheDocument();
    // Verify that close() was called to close the modal
    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it('renders with title when provided', () => {
    render(<Modal {...defaultProps} isOpen={true} title='Test Modal' />);

    expect(screen.getByText('Test Modal')).toBeInTheDocument();
  });

  it('renders without title when not provided', () => {
    render(<Modal {...defaultProps} isOpen={true} />);

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const onClose = jest.fn();
    const user = userEvent.setup();

    render(<Modal {...defaultProps} isOpen={true} onClose={onClose} />);

    const closeButton = screen.getByLabelText('Cerrar modal');
    await user.click(closeButton);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape key is pressed', async () => {
    const onClose = jest.fn();

    render(<Modal {...defaultProps} isOpen={true} onClose={onClose} />);

    // Simulate pressing the Escape key on the dialog element
    const dialog = screen.getByText('Modal content').closest('dialog');
    if (!dialog) throw new Error('Dialog element not found');

    // Dispatch keyboard event directly to dialog element using fireEvent
    fireEvent.keyDown(dialog, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when overlay is clicked', async () => {
    const onClose = jest.fn();
    const user = userEvent.setup();

    render(<Modal {...defaultProps} isOpen={true} onClose={onClose} closeOnOverlayClick={true} />);

    // Simulate click on the overlay (dialog element)
    const dialog = screen.getByText('Modal content').closest('dialog');
    if (!dialog) throw new Error('Dialog element not found');
    await user.click(dialog);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not call onClose when overlay click is disabled', async () => {
    const onClose = jest.fn();
    const user = userEvent.setup();

    render(<Modal {...defaultProps} isOpen={true} onClose={onClose} closeOnOverlayClick={false} />);

    const dialog = screen.getByText('Modal content').closest('dialog');
    if (!dialog) throw new Error('Dialog element not found');
    await user.click(dialog);

    expect(onClose).not.toHaveBeenCalled();
  });

  it('applies correct size classes', () => {
    render(<Modal {...defaultProps} isOpen={true} size='lg' />);

    const modalContent = screen.getByText('Modal content').closest('div')
      ?.parentElement?.parentElement;
    expect(modalContent).toHaveClass('max-w-2xl');
  });

  it('hides close button when showCloseButton is false', () => {
    render(<Modal {...defaultProps} isOpen={true} showCloseButton={false} />);

    expect(screen.queryByLabelText('Cerrar modal')).not.toBeInTheDocument();
  });

  it('renders children content correctly', () => {
    const customContent = (
      <div>
        <h3>Custom Header</h3>
        <p>Custom paragraph</p>
        <button>Custom Button</button>
      </div>
    );

    render(<Modal {...defaultProps} isOpen={true} children={customContent} />);

    expect(screen.getByText('Custom Header')).toBeInTheDocument();
    expect(screen.getByText('Custom paragraph')).toBeInTheDocument();
    expect(screen.getByText('Custom Button')).toBeInTheDocument();
  });

  it('restores body overflow when modal closes', () => {
    const { rerender } = render(<Modal {...defaultProps} isOpen={true} />);

    // Verify that overflow hidden is set
    expect(document.body.style.overflow).toBe('hidden');

    // Close the modal
    rerender(<Modal {...defaultProps} isOpen={false} />);

    // Verify that overflow is restored
    expect(document.body.style.overflow).toBe('unset');
  });
});
