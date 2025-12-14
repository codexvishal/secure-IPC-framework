interface StatusBadgeProps {
  status: 'SUCCESS' | 'DENIED' | 'ERROR' | 'PENDING';
  text?: string;
}

export default function StatusBadge({ status, text }: StatusBadgeProps) {
  const styles = {
    SUCCESS: 'bg-green-100 text-green-800 border-green-300',
    DENIED: 'bg-red-100 text-red-800 border-red-300',
    ERROR: 'bg-red-100 text-red-800 border-red-300',
    PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300'
  };

  const displayText = text || status;

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${styles[status]}`}
    >
      <span className="w-2 h-2 rounded-full bg-current mr-2"></span>
      {displayText}
    </span>
  );
}


