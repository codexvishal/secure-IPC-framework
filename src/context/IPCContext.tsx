import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { IPCLog, Channel } from '../types/ipc';
import { getChannels } from '../utils/acl';
import { getLogs, addLog } from '../utils/logger';

interface IPCContextType {
  channels: Channel[];
  logs: IPCLog[];
  addLogEntry: (log: Omit<IPCLog, 'id' | 'timestamp'>) => void;
  refreshChannels: () => void;
}

const IPCContext = createContext<IPCContextType | undefined>(undefined);

export function IPCProvider({ children }: { children: ReactNode }) {
  const [channels] = useState<Channel[]>(getChannels());
  const [logs, setLogs] = useState<IPCLog[]>(getLogs());

  const addLogEntry = (log: Omit<IPCLog, 'id' | 'timestamp'>) => {
    addLog(log);
    setLogs([...getLogs()]);
  };

  const refreshChannels = () => {
    // In real app, this would fetch from backend
  };

  return (
    <IPCContext.Provider value={{ channels, logs, addLogEntry, refreshChannels }}>
      {children}
    </IPCContext.Provider>
  );
}

export function useIPC() {
  const context = useContext(IPCContext);
  if (context === undefined) {
    throw new Error('useIPC must be used within an IPCProvider');
  }
  return context;
}

