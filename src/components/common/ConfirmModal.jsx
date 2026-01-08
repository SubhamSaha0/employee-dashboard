import { createPortal } from "react-dom";

const ConfirmModal = ({
  title,
  message,
  confirmText,
  onConfirm,
  onCancel,
}) => {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="w-full max-w-sm rounded-2xl bg-zinc-950 border border-zinc-800 p-6">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-zinc-400 mb-6">{message}</p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm rounded-lg bg-(--color-primary) hover:var(--color-primary-dull)"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body 
  );
};

export default ConfirmModal;
