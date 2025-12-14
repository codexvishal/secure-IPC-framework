import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { IPCProvider } from './context/IPCContext';
import Navbar from './components/Navbar';
import Dashboard from './routes/Dashboard';
import Authentication from './routes/Authentication';
import Authorization from './routes/Authorization';
import Transfer from './routes/Transfer';
import Logs from './routes/Logs';
import Architecture from './routes/Architecture';

function App() {
  console.log('App component rendering...');
  return (
    <IPCProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/auth" element={<Authentication />} />
            <Route path="/access" element={<Authorization />} />
            <Route path="/transfer" element={<Transfer />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/architecture" element={<Architecture />} />
          </Routes>
        </div>
      </BrowserRouter>
    </IPCProvider>
  );
}

export default App;
