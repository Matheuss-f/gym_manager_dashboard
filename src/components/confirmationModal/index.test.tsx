import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import ConfirmationModal from './index';

describe('ConfirmationModal', () => {
  const defaultProps = {
    open: true,
    title: 'Excluir aluno',
    message: 'Tem certeza que deseja excluir este aluno?',
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
  };

  it('should render the modal title', () => {
    render(<ConfirmationModal {...defaultProps} />);

    expect(
      screen.getByRole('heading', { name: 'Excluir aluno' }),
    ).toBeInTheDocument();
  });

  it('should render the modal message', () => {
    render(<ConfirmationModal {...defaultProps} />);

    expect(
      screen.getByText('Tem certeza que deseja excluir este aluno?'),
    ).toBeInTheDocument();
  });

  it('should render the cancel and confirm buttons', () => {
    render(<ConfirmationModal {...defaultProps} />);

    expect(screen.getByText('Cancelar')).toBeInTheDocument();
    expect(screen.getByText('Excluir')).toBeInTheDocument();
  });

  it('should call onConfirm when clicking the confirm button', () => {
    const onConfirm = vi.fn();

    render(<ConfirmationModal {...defaultProps} onConfirm={onConfirm} />);

    fireEvent.click(screen.getByText('Excluir'));

    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('should call onCancel when clicking the cancel button', () => {
    const onCancel = vi.fn();

    render(<ConfirmationModal {...defaultProps} onCancel={onCancel} />);

    fireEvent.click(screen.getByText('Cancelar'));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('should not render the modal content when open is false', () => {
    render(<ConfirmationModal {...defaultProps} open={false} />);

    expect(
      screen.queryByRole('heading', { name: 'Excluir aluno' }),
    ).not.toBeInTheDocument();
  });
});
