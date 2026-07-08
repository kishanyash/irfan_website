export default function ConfirmDialog({ open, title, body, confirmLabel = 'Delete', onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <div className="card-min bg-white p-6 max-w-sm w-full">
        <h3 className="font-display font-semibold text-brand-navy text-lg">{title}</h3>
        {body && <p className="mt-2 text-sm text-brand-ink/65">{body}</p>}
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="btn-outline !px-4 !py-2 text-sm">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="btn !px-4 !py-2 text-sm bg-red-600 text-white hover:bg-red-700"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
