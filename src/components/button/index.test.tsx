
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Button from './index';

describe('Button', () => {
  it('should render the button text', () => {
    render(<Button text="Salvar" onClick={vi.fn()} />);

    expect(
      screen.getByRole('button', { name: 'Salvar' }),
    ).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    const onClick = vi.fn();

    render(<Button text="Salvar" onClick={onClick} />);

    fireEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should render an icon when provided', () => {
    render(
      <Button
        text="Adicionar"
        onClick={vi.fn()}
        icon={<span data-testid="button-icon">+</span>}
      />,
    );

    expect(screen.getByTestId('button-icon')).toBeInTheDocument();
  });

  it('should use medium size by default', () => {
    render(<Button text="Salvar" onClick={vi.fn()} />);

    expect(screen.getByRole('button')).toHaveClass('px-4', 'py-2.5', 'text-sm');
  });

  it('should apply small size', () => {
    render(
      <Button text="Salvar" onClick={vi.fn()} size="small" />,
    );

    expect(screen.getByRole('button')).toHaveClass('px-3', 'py-2', 'text-xs');
  });

  it('should apply large size', () => {
    render(
      <Button text="Salvar" onClick={vi.fn()} size="large" />,
    );

    expect(screen.getByRole('button')).toHaveClass('px-6', 'py-3', 'text-sm');
  });

  it('should use contained variant by default', () => {
    render(<Button text="Salvar" onClick={vi.fn()} />);

    expect(screen.getByRole('button')).toHaveClass(
      'bg-primary',
      'text-white',
    );
  });

  it('should apply outlined variant', () => {
    render(
      <Button text="Salvar" onClick={vi.fn()} variant="outlined" />,
    );

    expect(screen.getByRole('button')).toHaveClass(
      'border',
      'border-primary',
      'bg-transparent',
    );
  });

  it('should apply text variant', () => {
    render(
      <Button text="Salvar" onClick={vi.fn()} variant="text" />,
    );

    expect(screen.getByRole('button')).toHaveClass(
      'bg-transparent',
      'text-primary',
    );
  });

  it('should be disabled when disabled is true', () => {
    render(
      <Button text="Salvar" onClick={vi.fn()} disabled />,
    );

    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('should not call onClick when disabled', () => {
    const onClick = vi.fn();

    render(
      <Button text="Salvar" onClick={onClick} disabled />,
    );

    fireEvent.click(screen.getByRole('button'));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('should use button type by default', () => {
    render(<Button text="Salvar" onClick={vi.fn()} />);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('should apply submit type', () => {
    render(
      <Button text="Enviar" onClick={vi.fn()} type="submit" />,
    );

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('should apply reset type', () => {
    render(
      <Button text="Limpar" onClick={vi.fn()} type="reset" />,
    );

    expect(screen.getByRole('button')).toHaveAttribute('type', 'reset');
  });
});
