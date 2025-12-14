export default function Architecture() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">System Architecture</h1>
          <p className="text-gray-600 mb-8">
            Visual representation of the Secure IPC Framework architecture showing
            user space and kernel space components.
          </p>

          {/* Architecture Diagram */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">System Architecture Diagram</h2>
            
            <div className="space-y-4 font-mono text-sm">
              {/* User Space */}
              <div className="border-2 border-blue-500 rounded-lg p-4 bg-blue-50">
                <div className="font-bold text-blue-900 mb-2">USER SPACE</div>
                <div className="pl-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">┌─────────────┐</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">│ Process A   │</span>
                    <span className="text-gray-500">(Sender)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">└─────┬───────┘</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">      │ IPC Request</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">      ▼</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">┌─────────────────┐</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">│ IPC Library     │</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">│ (User API)      │</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-700">└────────┬────────┘</span>
                  </div>
                </div>
              </div>

              {/* System Call Interface */}
              <div className="text-center py-2 border-t-2 border-b-2 border-dashed border-gray-400">
                <span className="text-gray-600 font-semibold">System Call Interface</span>
              </div>

              {/* Kernel Space */}
              <div className="border-2 border-green-500 rounded-lg p-4 bg-green-50">
                <div className="font-bold text-green-900 mb-2">KERNEL SPACE</div>
                <div className="pl-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-green-700">┌─────────────────────────┐</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-700">│ Secure IPC Manager     │</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-700">└───────────┬─────────────┘</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="border border-green-300 rounded p-2 bg-white">
                      <div className="text-green-800 font-semibold text-xs mb-1">Authentication</div>
                      <div className="text-xs text-gray-600">• PID Validation</div>
                      <div className="text-xs text-gray-600">• UID Verification</div>
                      <div className="text-xs text-gray-600">• Token Management</div>
                    </div>
                    <div className="border border-green-300 rounded p-2 bg-white">
                      <div className="text-green-800 font-semibold text-xs mb-1">Authorization</div>
                      <div className="text-xs text-gray-600">• ACL Checking</div>
                      <div className="text-xs text-gray-600">• Policy Enforcement</div>
                      <div className="text-xs text-gray-600">• Permission Validation</div>
                    </div>
                    <div className="border border-green-300 rounded p-2 bg-white">
                      <div className="text-green-800 font-semibold text-xs mb-1">Encryption</div>
                      <div className="text-xs text-gray-600">• AES-256 Encryption</div>
                      <div className="text-xs text-gray-600">• Key Management</div>
                      <div className="text-xs text-gray-600">• HMAC Integrity</div>
                    </div>
                    <div className="border border-green-300 rounded p-2 bg-white">
                      <div className="text-green-800 font-semibold text-xs mb-1">Logging</div>
                      <div className="text-xs text-gray-600">• Audit Trail</div>
                      <div className="text-xs text-gray-600">• Event Logging</div>
                      <div className="text-xs text-gray-600">• Security Alerts</div>
                    </div>
                  </div>
                  <div className="mt-4 border border-green-300 rounded p-2 bg-white">
                    <div className="text-green-800 font-semibold text-xs mb-1">Secure Kernel Buffer</div>
                    <div className="text-xs text-gray-600">Encrypted message storage in protected memory</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data Flow */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Data Flow</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded border-l-4 border-blue-500">
                <span className="font-bold text-blue-600">1.</span>
                <span className="text-gray-700">Process A initiates IPC request with PID and UID</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded border-l-4 border-green-500">
                <span className="font-bold text-green-600">2.</span>
                <span className="text-gray-700">OS authenticates sender (validate PID/UID)</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded border-l-4 border-purple-500">
                <span className="font-bold text-purple-600">3.</span>
                <span className="text-gray-700">OS checks ACL for authorization</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded border-l-4 border-yellow-500">
                <span className="font-bold text-yellow-600">4.</span>
                <span className="text-gray-700">Message encrypted with AES-256</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-indigo-50 rounded border-l-4 border-indigo-500">
                <span className="font-bold text-indigo-600">5.</span>
                <span className="text-gray-700">Encrypted message stored in secure kernel buffer</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded border-l-4 border-green-500">
                <span className="font-bold text-green-600">6.</span>
                <span className="text-gray-700">OS authenticates receiver</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded border-l-4 border-yellow-500">
                <span className="font-bold text-yellow-600">7.</span>
                <span className="text-gray-700">Message decrypted at receiver</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded border-l-4 border-blue-500">
                <span className="font-bold text-blue-600">8.</span>
                <span className="text-gray-700">Message delivered to Process B</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded border-l-4 border-gray-500">
                <span className="font-bold text-gray-600">9.</span>
                <span className="text-gray-700">All activities logged for audit</span>
              </div>
            </div>
          </div>

          {/* Security Features */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Security Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Authentication</h3>
                <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                  <li>PID validation</li>
                  <li>UID verification</li>
                  <li>Token-based sessions</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Authorization</h3>
                <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                  <li>Access Control Lists (ACL)</li>
                  <li>Fine-grained permissions</li>
                  <li>Default deny policy</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Encryption</h3>
                <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                  <li>AES-256 encryption</li>
                  <li>HMAC integrity</li>
                  <li>Secure key management</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Audit Logging</h3>
                <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                  <li>Timestamped logs</li>
                  <li>Success/failure tracking</li>
                  <li>Security monitoring</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


