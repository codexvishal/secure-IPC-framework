export interface Process {
  pid: number;
  uid: number;
  name: string;
}

export interface ACLEntry {
  pid: number;
  uid: number;
  permissions: 'READ' | 'WRITE' | 'READ_WRITE' | 'DENY';
}

export interface IPCLog {
  id: string;
  timestamp: string;
  senderPid: number;
  receiverPid: number;
  channel: string;
  operation: string;
  status: 'SUCCESS' | 'DENIED' | 'ERROR';
  message?: string;
}

export interface AuthResult {
  success: boolean;
  message: string;
  token?: number;
}

export interface Channel {
  id: string;
  name: string;
  acl: ACLEntry[];
}


