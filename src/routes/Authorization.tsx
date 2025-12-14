import { useState } from 'react';
import { checkPermission, getChannels } from '../utils/acl';
import ACLTable from '../components/ACLTable';
import StatusBadge from '../components/StatusBadge';
import { useIPC } from '../context/IPCContext';

export default function Authorization() {
  const { channels, addLogEntry } = useIPC();
  const [selectedChannel, setSelectedChannel] = useState(channels[0]?.id || 'CH001');
  const [senderPid, setSenderPid] = useState<number>(1234);
  const [receiverPid, setReceiverPid] = useState<number>(5678);
  const [operation, setOperation] = useState<'READ' | 'WRITE'>('READ');
  const [checkResult, setCheckResult] = useState<{ allowed: boolean; message: string } | null>(null);

  const currentChannel = channels.find(c => c.id === selectedChannel);

  const handleCheckPermission = () => {
    const result = checkPermission(selectedChannel, senderPid, receiverPid, operation);
    setCheckResult(result);

    // Log the authorization check
    addLogEntry({
      senderPid,
      receiverPid,
      channel: selectedChannel,
      operation: `AUTHZ_${operation}`,
      status: result.allowed ? 'SUCCESS' : 'DENIED',
      message: result.message
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Authorization & Access Control</h1>
          <p className="text-gray-600 mb-8">
            Simulate Access Control List (ACL) checking. The system verifies if processes
            have required permissions before allowing IPC operations.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* ACL Table */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Access Control Lists</h2>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Channel
                </label>
                <select
                  value={selectedChannel}
                  onChange={(e) => setSelectedChannel(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {channels.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.id} - {ch.name}
                    </option>
                  ))}
                </select>
              </div>

              {currentChannel && (
                <ACLTable entries={currentChannel.acl} channelId={currentChannel.id} />
              )}
            </div>

            {/* Permission Check */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Permission Check</h2>
              
              <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sender PID
                  </label>
                  <input
                    type="number"
                    value={senderPid}
                    onChange={(e) => setSenderPid(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Receiver PID
                  </label>
                  <input
                    type="number"
                    value={receiverPid}
                    onChange={(e) => setReceiverPid(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Operation
                  </label>
                  <select
                    value={operation}
                    onChange={(e) => setOperation(e.target.value as 'READ' | 'WRITE')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="READ">READ</option>
                    <option value="WRITE">WRITE</option>
                  </select>
                </div>

                <button
                  onClick={handleCheckPermission}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Check Permission
                </button>

                {checkResult && (
                  <div className="mt-4 p-4 rounded-lg bg-gray-50 border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-700">Result:</span>
                      <StatusBadge
                        status={checkResult.allowed ? 'SUCCESS' : 'DENIED'}
                        text={checkResult.allowed ? 'ALLOWED' : 'DENIED'}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{checkResult.message}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mt-6">
            <h3 className="font-semibold text-green-900 mb-2">ACL Permission Rules:</h3>
            <ul className="list-disc list-inside text-sm text-green-800 space-y-1">
              <li><strong>READ:</strong> Process can read messages from channel</li>
              <li><strong>WRITE:</strong> Process can write messages to channel</li>
              <li><strong>READ_WRITE:</strong> Process has both read and write permissions</li>
              <li><strong>DENY:</strong> Process is explicitly denied access</li>
              <li>If process not in ACL, access is denied by default</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


