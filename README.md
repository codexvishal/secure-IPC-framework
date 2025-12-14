# Secure Inter-Process Communication (IPC) Framework Simulator

A comprehensive frontend simulation of a Secure IPC Framework for Operating Systems. This academic project demonstrates authentication, authorization, encryption, and audit logging mechanisms for inter-process communication.

## 🚀 Features

- **Process Authentication**: Simulate PID and UID validation
- **Authorization & ACL**: Access Control List management and permission checking
- **Secure Data Transfer**: Complete IPC flow with encryption simulation
- **Audit Logging**: Comprehensive logging and monitoring
- **System Architecture**: Visual representation of user/kernel space
- **Modern UI**: Clean, responsive interface built with React and Tailwind CSS

## 📋 Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Context API** for state management

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx
│   ├── FlowStepCard.tsx
│   ├── StatusBadge.tsx
│   ├── LogTable.tsx
│   └── ACLTable.tsx
├── routes/             # Page components
│   ├── Dashboard.tsx
│   ├── Authentication.tsx
│   ├── Authorization.tsx
│   ├── Transfer.tsx
│   ├── Logs.tsx
│   └── Architecture.tsx
├── context/           # State management
│   └── IPCContext.tsx
├── utils/             # Utility functions
│   ├── encrypt.ts
│   ├── auth.ts
│   ├── acl.ts
│   └── logger.ts
├── types/             # TypeScript types
│   └── ipc.ts
├── App.tsx            # Main app component
└── main.tsx           # Entry point
```

## 🎯 Pages

### Dashboard (`/`)
- Project overview
- Step-by-step IPC flow
- Quick navigation to modules

### Authentication (`/auth`)
- Simulate process authentication
- PID and UID validation
- Token generation

### Authorization (`/access`)
- Access Control List (ACL) management
- Permission checking
- Policy enforcement simulation

### Data Transfer (`/transfer`)
- Complete IPC message transfer
- Step-by-step process visualization
- Encryption/decryption simulation

### Logs (`/logs`)
- View all IPC activities
- Statistics and monitoring
- Audit trail

### Architecture (`/architecture`)
- System architecture diagram
- Data flow visualization
- Security features overview

## 🔐 Security Features Simulated

1. **Authentication**
   - Process ID (PID) validation
   - User ID (UID) verification
   - Token-based sessions

2. **Authorization**
   - Access Control Lists (ACL)
   - Fine-grained permissions (READ, WRITE, READ_WRITE, DENY)
   - Default deny policy

3. **Encryption**
   - Message encryption simulation (Base64 for demo)
   - In real OS: AES-256-CBC
   - HMAC integrity verification

4. **Audit Logging**
   - Timestamped logs
   - Success/failure tracking
   - Security monitoring

## 📚 Academic Use

This project is designed for:
- Operating Systems courses
- Final year projects
- Viva presentations
- Understanding IPC security concepts

## 🎓 How It Works

### IPC Flow

1. **Process A** initiates IPC request with PID and UID
2. **OS** authenticates sender (validate PID/UID)
3. **OS** checks ACL for authorization
4. **Message** encrypted with AES-256
5. **Encrypted message** stored in secure kernel buffer
6. **OS** authenticates receiver
7. **Message** decrypted at receiver
8. **Message** delivered to Process B
9. **All activities** logged for audit

### Simulation Details

- All logic runs in the frontend (no backend required)
- Encryption uses Base64 encoding for demonstration
- In real OS, this would use AES-256-CBC
- ACL and authentication rules are simulated
- Logs are stored in memory (in-memory simulation)

## 🚦 Running the Project

```bash
# Development mode
npm run dev

# The app will open at http://localhost:5173
```

## 📝 Notes for Viva

### Key Points to Explain:

1. **Why Secure IPC?**
   - Traditional IPC lacks security
   - No authentication/authorization
   - Messages in plaintext
   - No audit trail

2. **Security Layers:**
   - Authentication (who you are)
   - Authorization (what you can do)
   - Encryption (protect data)
   - Logging (audit trail)

3. **Architecture:**
   - User space vs Kernel space
   - System call interface
   - Secure kernel buffer
   - Module separation

4. **Real-World Applications:**
   - System services communication
   - Microservices security
   - Financial systems
   - Healthcare data exchange

## 🔧 Development

```bash
# Lint code
npm run lint

# Type checking
npm run type-check
```

## 📄 License

Academic Project - For Educational Purposes

## 👨‍💻 Author

OS Project - Secure IPC Framework Simulator

---

**Built with ❤️ for Operating Systems Education**
