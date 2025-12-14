import type { Channel } from '../types/ipc';

// Sample ACL data
const defaultChannels: Channel[] = [
  {
    id: 'CH001',
    name: 'System Channel',
    acl: [
      { pid: 1234, uid: 1000, permissions: 'READ_WRITE' },
      { pid: 5678, uid: 1001, permissions: 'READ' },
      { pid: 9012, uid: 1002, permissions: 'DENY' }
    ]
  },
  {
    id: 'CH002',
    name: 'User Channel',
    acl: [
      { pid: 1234, uid: 1000, permissions: 'READ_WRITE' },
      { pid: 5678, uid: 1001, permissions: 'READ_WRITE' }
    ]
  }
];

export function getChannels(): Channel[] {
  return defaultChannels;
}

export function checkPermission(
  channelId: string,
  senderPid: number,
  receiverPid: number,
  operation: 'READ' | 'WRITE'
): { allowed: boolean; message: string } {
  const channel = defaultChannels.find(c => c.id === channelId);
  
  if (!channel) {
    return {
      allowed: false,
      message: `Channel ${channelId} not found`
    };
  }

  // Check sender permissions
  const senderEntry = channel.acl.find(e => e.pid === senderPid);
  if (!senderEntry) {
    return {
      allowed: false,
      message: `Sender PID ${senderPid} not in ACL - Access DENIED`
    };
  }

  if (senderEntry.permissions === 'DENY') {
    return {
      allowed: false,
      message: `Sender PID ${senderPid} has DENY permission - Access DENIED`
    };
  }

  if (operation === 'WRITE' && senderEntry.permissions === 'READ') {
    return {
      allowed: false,
      message: `Sender PID ${senderPid} only has READ permission - WRITE DENIED`
    };
  }

  // Check receiver permissions
  const receiverEntry = channel.acl.find(e => e.pid === receiverPid);
  if (!receiverEntry) {
    return {
      allowed: false,
      message: `Receiver PID ${receiverPid} not in ACL - Access DENIED`
    };
  }

  if (receiverEntry.permissions === 'DENY') {
    return {
      allowed: false,
      message: `Receiver PID ${receiverPid} has DENY permission - Access DENIED`
    };
  }

  if (operation === 'READ' && receiverEntry.permissions === 'WRITE') {
    return {
      allowed: true,
      message: `Access ALLOWED - Receiver has WRITE permission (includes READ)`
    };
  }

  return {
    allowed: true,
    message: `Access ALLOWED - Both processes have required permissions`
  };
}

export function addACLEntry(
  channelId: string,
  pid: number,
  uid: number,
  permissions: 'READ' | 'WRITE' | 'READ_WRITE' | 'DENY'
): boolean {
  const channel = defaultChannels.find(c => c.id === channelId);
  if (!channel) return false;

  const existing = channel.acl.find(e => e.pid === pid);
  if (existing) {
    existing.permissions = permissions;
  } else {
    channel.acl.push({ pid, uid, permissions });
  }
  return true;
}

