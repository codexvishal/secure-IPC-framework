import { useState } from 'react';
import { authenticateProcess } from '../utils/auth';
import type { AuthResult } from '../types/ipc';
import StatusBadge from '../components/StatusBadge';
import { useIPC } from '../context/IPCContext';

export default function Authentication() {
  const [pid, setPid] = useState<number>(1234);
  const [uid, setUid] = useState<number>(1000);
  const [result, setResult] = useState<AuthResult | null>(null);
  const { addLogEntry } = useIPC();

  const handleAuthenticate = () => {
    const authResult = authenticateProcess(pid, uid);
    setResult(authResult);

    // Log the authentication attempt
    addLogEntry({
      senderPid: pid,
      receiverPid: 0,
      channel: 'AUTH',
      operation: 'AUTHENTICATION',
      status: authResult.success ? 'SUCCESS' : 'DENIED',
      message: authResult.message
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Process Authentication</h1>
          <p className="text-gray-600 mb-8">
            Simulate OS-level process authentication. The system validates Process ID (PID)
            and User ID (UID) before allowing IPC operations.
          </p>

          {/* Authentication Form */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Authentication Request</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Process ID (PID)
                </label>
                <input
                  type="number"
                  value={pid}
                  onChange={(e) => setPid(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter PID (e.g., 1234)"
                />
                <p className="mt-1 text-xs text-gray-500">
                  PID must be greater than 0 and less than 100000
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  User ID (UID)
                </label>
                <input
                  type="number"
                  value={uid}
                  onChange={(e) => setUid(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter UID (e.g., 1000)"
                />
                <p className="mt-1 text-xs text-gray-500">
                  UID must be between 0 and 65535
                </p>
              </div>

              <button
                onClick={handleAuthenticate}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Authenticate Process
              </button>
            </div>
          </div>

          {/* Result Display */}
          {result && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Authentication Result</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Status:</span>
                  <StatusBadge status={result.success ? 'SUCCESS' : 'DENIED'} />
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">Message:</p>
                  <p className="text-gray-800 font-mono text-sm">{result.message}</p>
                </div>

                {result.success && result.token && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Authentication Token:</p>
                    <p className="text-blue-800 font-mono font-semibold">{result.token}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      This token is used for subsequent IPC operations
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* OS Simulation Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-6">
            <h3 className="font-semibold text-blue-900 mb-2">How it works in OS:</h3>
            <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
              <li>OS checks if PID exists in process table (/proc/[pid])</li>
              <li>Verifies UID matches process owner (getuid() system call)</li>
              <li>Generates session token for authenticated process</li>
              <li>Token stored in kernel memory for subsequent operations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


