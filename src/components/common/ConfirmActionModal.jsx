const ConfirmActionModal = ({
  open,
  title,
  message,
  confirmText,
  confirmColor = "bg-blue-600",
  loading,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-[420px]">

        <div className="border-b p-6">
          <h2 className="text-2xl font-bold">
            {title}
          </h2>
        </div>

        <div className="p-6">
          <p className="text-gray-600">
            {message}
          </p>
        </div>

        <div className="border-t p-5 flex justify-end gap-3">

          <button
            onClick={onCancel}
            disabled={loading}
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className={`px-5 py-2 rounded-lg text-white ${confirmColor}`}
          >
            {loading ? "Please wait..." : confirmText}
          </button>

        </div>

      </div>

    </div>
  );
};

export default ConfirmActionModal;