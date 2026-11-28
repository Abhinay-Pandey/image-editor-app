import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const getSelectForLabel = (labelText) => {
  const label = screen.getByText(labelText, { selector: 'label' });
  return label.parentElement.querySelector('select');
};

describe('Image Editor Pro', () => {
  test('renders the app and the default exam requirements', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /image editor pro/i })).toBeInTheDocument();
    expect(screen.getByText(/professional image resizing and compression/i)).toBeInTheDocument();
    expect(screen.getByText(/200×230px, 20-200KB/i)).toBeInTheDocument();
  });

  test('updates preset dimensions and size requirements when the exam changes', () => {
    render(<App />);

    fireEvent.change(getSelectForLabel('Exam'), { target: { value: 'SSC' } });

    expect(screen.getByText(/100×120px, 20-50KB/i)).toBeInTheDocument();
  });

  test('updates the preset requirements when switching from photo to signature', () => {
    render(<App />);

    fireEvent.change(getSelectForLabel('Type'), { target: { value: 'signature' } });

    expect(screen.getByText(/140×60px, 10-50KB/i)).toBeInTheDocument();
  });

  test('shows custom dimension controls in custom mode', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /custom mode/i }));

    expect(screen.getByText('Width (px)')).toBeInTheDocument();
    expect(screen.getByText('Height (px)')).toBeInTheDocument();
    expect(screen.getByText('Target Size (KB)')).toBeInTheDocument();
  });

  test('opens advanced output settings', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /advanced/i }));

    expect(screen.getByText('Output Format')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /webp/i })).toBeInTheDocument();
  });
});
