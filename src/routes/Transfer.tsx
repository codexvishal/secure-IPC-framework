import { useState } from 'react';
import { encryptMessage, decryptMessage } from '../utils/encrypt';
import { authenticateProcess } from '../utils/auth';
import { checkPermission } from '../utils/acl';
import StatusBadge from '../components/StatusBadge';
import { useIPC } from '../context/IPCContext';

type StepStatus = 'pending' | 'processing' | 'success' | 'error';

interface Step {
  name: string;
  status: StepStatus;
  message: string;
}

export default function Transfer() {
  const { addLogEntry } = useIPC();
  const [plaintext, setPlaintext] = useState('Hello, this is a secure IPC message!');
  const [senderPid, setSenderPid] = useState<number>(1234);
  const [senderUid, setSenderUid] = useState<number>(1000);
  const [receiverPid, setReceiverPid] = useState<number>(5678);
  const [receiverUid, setReceiverUid] = useState<number>(1001);
  const [channel, setChannel] = useState('CH001');
  const [encrypted, setEncrypted] = useState<string>('');
  const [decrypted, setDecrypted] = useState<string>('');
  const [steps, setSteps] = useState<Step[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const resetSteps = () => {
    return [
      { name: 'Sender Authentication', status: 'pending' as StepStatus, message: '' },
      { name: 'Authorization Check', status: 'pending' as StepStatus, message: '' },
      { name: 'Message Encryption', status: 'pending' as StepStatus, message: '' },
      { name: 'Kernel Buffer Transfer', status: 'pending' as StepStatus, message: '' },
      { name: 'Receiver Authentication', status: 'pending' as StepStatus, message: '' },
      { name: 'Message Decryption', status: 'pending' as StepStatus, message: '' },
      { name: 'Message Delivery', status: 'pending' as StepStatus, message: '' }
    ];
  };

  const updateStep = (index: number, status: StepStatus, message: string) => {
    setSteps(prev => {
      const newSteps = [...prev];
      newSteps[index] = { ...newSteps[index], status, message };
      return newSteps;
    });
  };

  const simulateTransfer = async () => {
    setIsProcessing(true);
    setSteps(resetSteps());
    setEncrypted('');
    setDecrypted('');

    // Step 1: Sender Authentication
    await new Promise(resolve => setTimeout(resolve, 500));
    updateStep(0, 'processing', 'Validating sender credentials...');
    await new Promise(resolve => setTimeout(resolve, 800));
    const senderAuth = authenticateProcess(senderPid, senderUid);
    if (!senderAuth.success) {
      updateStep(0, 'error', senderAuth.message);
      setIsProcessing(false);
      addLogEntry({
        senderPid,
        receiverPid,
        channel,
        operation: 'IPC_SEND',
        status: 'DENIED',
        message: 'Sender authentication failed'
      });
      return;
    }
    updateStep(0, 'success', `Authenticated: Token ${senderAuth.token}`);

    // Step 2: Authorization Check
    await new Promise(resolve => setTimeout(resolve, 500));
    updateStep(1, 'processing', 'Checking ACL permissions...');
    await new Promise(resolve => setTimeout(resolve, 600));
    const authz = checkPermission(channel, senderPid, receiverPid, 'WRITE');
    if (!authz.allowed) {
      updateStep(1, 'error', authz.message);
      setIsProcessing(false);
      addLogEntry({
        senderPid,
        receiverPid,
        channel,
        operation: 'IPC_SEND',
        status: 'DENIED',
        message: authz.message
      });
      return;
    }
    updateStep(1, 'success', 'Access granted');

    // Step 3: Encryption
    await new Promise(resolve => setTimeout(resolve, 500));
    updateStep(2, 'processing', 'Encrypting message with AES-256...');
    await new Promise(resolve => setTimeout(resolve, 700));
    const encryptedMsg = encryptMessage(plaintext);
    setEncrypted(encryptedMsg);
    updateStep(2, 'success', 'Message encrypted successfully');

    // Step 4: Kernel Buffer Transfer
    await new Promise(resolve => setTimeout(resolve, 500));
    updateStep(3, 'processing', 'Transferring through secure kernel buffer...');
    await new Promise(resolve => setTimeout(resolve, 600));
    updateStep(3, 'success', 'Message stored in kernel buffer');

    // Step 5: Receiver Authentication
    await new Promise(resolve => setTimeout(resolve, 500));
    updateStep(4, 'processing', 'Validating receiver credentials...');
    await new Promise(resolve => setTimeout(resolve, 800));
    const receiverAuth = authenticateProcess(receiverPid, receiverUid);
    if (!receiverAuth.success) {
      updateStep(4, 'error', receiverAuth.message);
      setIsProcessing(false);
      return;
    }
    updateStep(4, 'success', `Authenticated: Token ${receiverAuth.token}`);

    // Step 6: Decryption
    await new Promise(resolve => setTimeout(resolve, 500));
    updateStep(5, 'processing', 'Decrypting message...');
    await new Promise(resolve => setTimeout(resolve, 700));
    const decryptedMsg = decryptMessage(encryptedMsg);
    setDecrypted(decryptedMsg);
    updateStep(5, 'success', 'Message decrypted successfully');

    // Step 7: Delivery
    await new Promise(resolve => setTimeout(resolve, 500));
    updateStep(6, 'processing', 'Delivering to receiver...');
    await new Promise(resolve => setTimeout(resolve, 400));
    updateStep(6, 'success', 'Message delivered successfully');

    // Log success
    addLogEntry({
      senderPid,
      receiverPid,
      channel,
      operation: 'IPC_SEND',
      status: 'SUCCESS',
      message: `Message transferred: ${plaintext.length} bytes`
    });

    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Secure Data Transfer</h1>
          <p className="text-gray-600 mb-8">
            Simulate complete IPC message transfer with authentication, authorization,
            encryption, and secure kernel buffer transfer.
          </p>

          {/* Configuration */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">IPC Configuration</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sender PID</label>
                <input
                  type="number"
                  value={senderPid}
                  onChange={(e) => setSenderPid(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sender UID</label>
                <input
                  type="number"
                  value={senderUid}
                  onChange={(e) => setSenderUid(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Receiver PID</label>
                <input
                  type="number"
                  value={receiverPid}
                  onChange={(e) => setReceiverPid(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Receiver UID</label>
                <input
                  type="number"
                  value={receiverUid}
                  onChange={(e) => setReceiverUid(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Channel</label>
                <input
                  type="text"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Message</h2>
            <textarea
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter message to send..."
            />
            <button
              onClick={simulateTransfer}
              disabled={isProcessing || !plaintext.trim()}
              className="mt-4 w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              {isProcessing ? 'Processing...' : 'Start Secure Transfer'}
            </button>
          </div>

          {/* Steps */}
          {steps.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Transfer Steps</h2>
              <div className="space-y-3">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-4 p-4 rounded-lg border-2 ${
                      step.status === 'success'
                        ? 'bg-green-50 border-green-300'
                        : step.status === 'error'
                        ? 'bg-red-50 border-red-300'
                        : step.status === 'processing'
                        ? 'bg-blue-50 border-blue-300'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {step.status === 'success' && (
                        <span className="text-green-600 font-bold">✓</span>
                      )}
                      {step.status === 'error' && (
                        <span className="text-red-600 font-bold">✗</span>
                      )}
                      {step.status === 'processing' && (
                        <span className="text-blue-600 font-bold animate-pulse">⟳</span>
                      )}
                      {step.status === 'pending' && (
                        <span className="text-gray-400 font-bold">○</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{step.name}</p>
                      {step.message && (
                        <p className="text-sm text-gray-600 mt-1">{step.message}</p>
                      )}
                    </div>
                    <StatusBadge
                      status={
                        step.status === 'success'
                          ? 'SUCCESS'
                          : step.status === 'error'
                          ? 'ERROR'
                          : step.status === 'processing'
                          ? 'PENDING'
                          : 'PENDING'
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Encrypted/Decrypted Messages */}
          {(encrypted || decrypted) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {encrypted && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Encrypted Message</h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm overflow-x-auto">
                    {encrypted}
                  </div>
                </div>
              )}
              {decrypted && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Decrypted Message</h3>
                  <div className="bg-gray-50 p-4 rounded border border-gray-200">
                    {decrypted}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


