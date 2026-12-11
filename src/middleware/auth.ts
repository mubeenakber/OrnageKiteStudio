import crypto from 'crypto';
import { NextFunction, Request, Response } from 'express';
import { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from '../lib/firebase-admin.ts';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
}

export const BOOTSTRAPPED_ADMIN_EMAIL =
  process.env.ADMIN_LOGIN_EMAIL || 'khanmati865@gmail.com';
const EXPECTED_ADMIN_PASSWORD =
  process.env.ADMIN_LOGIN_PASSWORD || 'OrangeKite';

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  crypto.createHash('sha256').update(`${BOOTSTRAPPED_ADMIN_EMAIL}:${EXPECTED_ADMIN_PASSWORD}:oks`).digest('hex');

function timingSafeEqualStr(aVal: string, bVal: string): boolean {
  const a = Buffer.from(aVal);
  const b = Buffer.from(bVal);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  if (!email || !password) return false;
  const emailMatch = timingSafeEqualStr(
    email.trim().toLowerCase(),
    BOOTSTRAPPED_ADMIN_EMAIL.trim().toLowerCase()
  );
  const passwordMatch = timingSafeEqualStr(password, EXPECTED_ADMIN_PASSWORD);
  return emailMatch && passwordMatch;
}

export function issueAdminSessionToken(email: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12h
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: unknown): boolean {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (!timingSafeEqualStr(sig, expectedSig)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return Boolean(
      parsed.email &&
        parsed.exp > Date.now() &&
        parsed.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
    );
  } catch {
    return false;
  }
}

function verifyStudioApiKey(providedKey: unknown): boolean {
  const configuredKey = process.env.STUDIO_API_KEY;
  if (!configuredKey || typeof providedKey !== 'string' || !providedKey) {
    return false;
  }
  return timingSafeEqualStr(providedKey, configuredKey);
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Missing token' });
  }

  const token = authHeader.split('Bearer ')[1];
  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return res.status(401).json({ success: false, error: 'Unauthorized: Invalid token' });
  }
};

export const optionalAuth = async (
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split('Bearer ')[1];
    try {
      const decodedToken = await adminAuth.verifyIdToken(token);
      req.user = decodedToken;
    } catch {
      // Ignore invalid optional tokens
    }
  }
  next();
};

export async function hasStudioAccess(req: AuthRequest): Promise<boolean> {
  if (verifyStudioApiKey(req.headers['x-api-key'])) {
    return true;
  }

  if (verifyAdminSessionToken(req.headers['x-studio-token'])) {
    return true;
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split('Bearer ')[1];
    try {
      const decodedToken = await adminAuth.verifyIdToken(token);
      if (
        decodedToken.email_verified &&
        decodedToken.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
      ) {
        req.user = decodedToken;
        return true;
      }
    } catch {
      return false;
    }
  }

  return false;
}

export const requireStudioAccess = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (verifyStudioApiKey(req.headers['x-api-key'])) {
    return next();
  }

  if (verifyAdminSessionToken(req.headers['x-studio-token'])) {
    return next();
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split('Bearer ')[1];
    try {
      const decodedToken = await adminAuth.verifyIdToken(token);
      if (
        decodedToken.email_verified &&
        decodedToken.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
      ) {
        req.user = decodedToken;
        return next();
      }
      return res.status(403).json({ success: false, error: 'Forbidden: Studio Partner privileges required' });
    } catch (error) {
      console.error('Error verifying admin Firebase ID token:', error);
      return res.status(401).json({ success: false, error: 'Unauthorized: Invalid token' });
    }
  }

  return res.status(401).json({ success: false, error: 'Unauthorized: Authentication required' });
};
