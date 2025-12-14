import type { IPCLog } from '../types/ipc';

// In-memory log storage (simulated)
let logs: IPCLog[] = [];

export function addLog(log: Omit<IPCLog, 'id' | 'timestamp'>): IPCLog {
  const newLog: IPCLog = {
    id: `LOG-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
    ...log
  };
  logs.unshift(newLog); // Add to beginning
  // Keep only last 100 logs
  if (logs.length > 100) {
    logs = logs.slice(0, 100);
  }
  return newLog;
}

export function getLogs(): IPCLog[] {
  return logs;
}

export function clearLogs(): void {
  logs = [];
}

export function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
}

