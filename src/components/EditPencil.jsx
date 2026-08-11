export default function EditPencil({ onClick, label, className = '' }) {
  return (
    <button
      type="button"
      className={`edit-pencil ${className}`.trim()}
      onClick={onClick}
      aria-label={label || 'Edit this section'}
      title={label || 'Edit this section'}
    >
      ✎
    </button>
  );
}
