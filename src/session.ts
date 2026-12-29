// In-memory session store. Survives navigation but resets on full app restart.
// Swap with AsyncStorage to persist across cold restarts.

type Role = 'member' | 'agent' | 'both';

let _role: Role | null = null;
let _name: string = '';
let _phone: string = '';

export function setPendingName(name: string) { _name = name; }
export function setPendingPhone(phone: string) { _phone = phone; }

export function saveSession(role: Role) { _role = role; }

export function getSession(): { role: Role; name: string; phone: string } | null {
  return _role ? { role: _role, name: _name, phone: _phone } : null;
}

export function getName(): string { return _name; }
export function getPhone(): string { return _phone; }

// "+91 98490 •••• 12" masking for a 10-digit phone string
export function maskedPhone(phone: string): string {
  if (phone.length < 7) return '+91 ' + phone;
  return '+91 ' + phone.slice(0, 5) + ' •••• ' + phone.slice(-2);
}

export function clearSession() {
  _role = null;
  _name = '';
  _phone = '';
}
