import { useIPC } from '../context/IPCContext';
import LogTable from '../components/LogTable';
import StatusBadge from '../components/StatusBadge';

export default function Logs() {
  const { logs } = useIPC();

  const successCount = logs.filter(l => l.status === 'SUCCESS').length;
  const deniedCount = logs.filter(l => l.status === 'DENIED').length;
  const errorCount = logs.filter(l => l.status === 'ERROR').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">IPC Logs & Monitoring</h1>
          <p className="text-gray-600 mb-8">
            View all IPC activities with timestamps, process IDs, and status.
            This audit trail helps monitor security and troubleshoot issues.
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-2xl font-bold text-gray-800">{logs.length}</div>
              <div className="text-sm text-gray-600 mt-1">Total Logs</div>
            </div>
            <div className="bg-green-50 rounded-lg shadow-md p-6 border-l-4 border-green-500">
              <div className="text-2xl font-bold text-green-700">{successCount}</div>
              <div className="text-sm text-green-600 mt-1">Successful</div>
            </div>
            <div className="bg-red-50 rounded-lg shadow-md p-6 border-l-4 border-red-500">
              <div className="text-2xl font-bold text-red-700">{deniedCount}</div>
              <div className="text-sm text-red-600 mt-1">Denied</div>
            </div>
            <div className="bg-yellow-50 rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
              <div className="text-2xl font-bold text-yellow-700">{errorCount}</div>
              <div className="text-sm text-yellow-600 mt-1">Errors</div>
            </div>
          </div>

          {/* Log Table */}
          <LogTable logs={logs} />

          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-6">
            <h3 className="font-semibold text-blue-900 mb-2">Log Information:</h3>
            <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
              <li>All IPC operations are logged with timestamp and status</li>
              <li>Logs include sender/receiver PIDs, channel, and operation type</li>
              <li>Failed operations are logged for security audit</li>
              <li>In production OS, logs are stored in /var/log/ipc_audit.log</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


