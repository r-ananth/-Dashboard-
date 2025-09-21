const Notification = ({ open, message, type, onClose }) => {
  if (!open) return null;

  return (
    <div className={`notification ${type}`}>
      <span>{type === 'success' ? '✅' : '❌'}</span>
      <span>{message}</span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
        <span>×</span>
      </button>
    </div>
  );
};

export default Notification;