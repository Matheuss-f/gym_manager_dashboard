import { Modal, Box } from '@mui/material';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import Button from '../button';

interface ConfirmationModalProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmationModal({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmationModalProps) {
  return (
    <Modal open={open} onClose={onCancel}>
      <Box className="absolute left-1/2 top-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-surface p-6 shadow-xl outline-none">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <WarningAmberOutlinedIcon fontSize="large" />
        </div>
        <h2 className="text-xl font-bold text-text-primary">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {message}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button text="Cancelar" onClick={onCancel} variant="outlined" />
          <Button text="Excluir" onClick={onConfirm} size="medium" />
        </div>
      </Box>
    </Modal>
  );
}

export default ConfirmationModal;
