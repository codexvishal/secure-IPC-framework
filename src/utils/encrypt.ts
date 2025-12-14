// Simple encryption simulation (Base64 encoding for demo purposes)
// In real OS, this would use AES-256

export function encryptMessage(plaintext: string): string {
  if (!plaintext) return '';
  // Simulate encryption by Base64 encoding (for demo)
  // In real implementation: AES-256-CBC encryption
  const encoded = btoa(unescape(encodeURIComponent(plaintext)));
  // Add prefix to show it's "encrypted"
  return `ENC:${encoded}`;
}

export function decryptMessage(ciphertext: string): string {
  if (!ciphertext || !ciphertext.startsWith('ENC:')) return '';
  try {
    const encoded = ciphertext.replace('ENC:', '');
    // Simulate decryption
    return decodeURIComponent(escape(atob(encoded)));
  } catch (e) {
    return '[Decryption Error]';
  }
}

export function generateKey(): string {
  // Simulate key generation
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}


