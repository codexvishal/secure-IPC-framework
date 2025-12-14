import { Link } from 'react-router-dom';
import FlowStepCard from '../components/FlowStepCard';

export default function Dashboard() {
  const steps = [
    {
      step: 1,
      title: 'Process Authentication',
      description: 'Verify Process ID (PID) and User ID (UID) before allowing IPC communication',
      path: '/auth'
    },
    {
      step: 2,
      title: 'Authorization & ACL',
      description: 'Check Access Control List to ensure process has required permissions',
      path: '/access'
    },
    {
      step: 3,
      title: 'Message Encryption',
      description: 'Encrypt message using AES-256 before transferring through kernel buffer',
      path: '/transfer'
    },
    {
      step: 4,
      title: 'Secure Transfer',
      description: 'Transfer encrypted message through secure kernel buffer to receiver',
      path: '/transfer'
    },
    {
      step: 5,
      title: 'Receiver Authentication',
      description: 'Authenticate receiving process before delivering message',
      path: '/auth'
    },
    {
      step: 6,
      title: 'Message Decryption',
      description: 'Decrypt message at receiver and deliver to process',
      path: '/transfer'
    },
    {
      step: 7,
      title: 'Audit Logging',
      description: 'Log all IPC activities with timestamp and status for security audit',
      path: '/logs'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Secure Inter-Process Communication Framework
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            A comprehensive simulation of secure IPC mechanisms in Operating Systems.
            This framework demonstrates authentication, authorization, encryption, and
            audit logging for inter-process communication.
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-600 text-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-2">Authentication</h3>
            <p className="text-blue-100">
              Verify process identity using PID and UID validation
            </p>
          </div>
          <div className="bg-green-600 text-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-2">Authorization</h3>
            <p className="text-green-100">
              Enforce access control using ACL (Access Control List)
            </p>
          </div>
          <div className="bg-purple-600 text-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-2">Encryption</h3>
            <p className="text-purple-100">
              Protect messages with AES-256 encryption
            </p>
          </div>
        </div>

        {/* Flow Steps */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">IPC Flow Steps</h2>
          <div className="space-y-4">
            {steps.map((step) => (
              <Link key={step.step} to={step.path}>
                <FlowStepCard
                  step={step.step}
                  title={step.title}
                  description={step.description}
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/auth"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-center font-semibold transition-colors"
            >
              Test Authentication
            </Link>
            <Link
              to="/access"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-center font-semibold transition-colors"
            >
              Check ACL
            </Link>
            <Link
              to="/transfer"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg text-center font-semibold transition-colors"
            >
              Transfer Message
            </Link>
            <Link
              to="/logs"
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg text-center font-semibold transition-colors"
            >
              View Logs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

