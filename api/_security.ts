import type { Request, Response } from 'express';

// These defenses complement (do not replace) a distributed edge/WAF rate limit.
// Serverless instances do not share memory; use a durable rate-limit store if traffic grows.
const hits = new Map<string, { count: number; until: number }>();
const MAX_ENTRIES = 3000;
const MAX_BODY_BYTES = 32 * 1024;

function allowedOrigin(origin: string, host: string): boolean {
  try {
    const value = new URL(origin);
    if (!['https:', 'http:'].includes(value.protocol)) return false;
    if (value.host !== host) return false;
    if (value.protocol === 'http:' && !(host.startsWith('localhost:') || host.startsWith('127.0.0.1:'))) return false;
    return true;
  } catch { return false; }
}

export function protectPublicPost(
  req: Request, res: Response,
  area: string,
  maxRequests: number,
  windowMs: number,
): boolean {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({success:false,message:'Method not allowed'});
    return false;
  }
  const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/json') {
    res.status(415).json({success:false,message:'يُرجى إرسال البيانات بصيغة JSON.'});
    return false;
  }
  const origin = req.headers.origin;
  const host = String(req.headers.host || '');
  // A valid cross-site browser request must never reach state-changing endpoints.
  if (origin && !allowedOrigin(origin, host)) {
    res.status(403).json({success:false,message:'الطلب غير مسموح من هذا الموقع.'});
    return false;
  }
  if (!origin && req.headers['sec-fetch-site'] === 'cross-site') {
    res.status(403).json({success:false,message:'الطلب غير مسموح.'});
    return false;
  }
  const bodySize = Buffer.byteLength(JSON.stringify(req.body ?? {}),'utf8');
  if (bodySize > MAX_BODY_BYTES || Number(req.headers['content-length'] || 0) > MAX_BODY_BYTES) {
    res.status(413).json({success:false,message:'حجم الطلب أكبر من المسموح.'});
    return false;
  }
  const ip = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim().slice(0,90);
  const now = Date.now();
  if (hits.size > MAX_ENTRIES) {
    for (const [key,value] of hits) if (value.until <= now) hits.delete(key);
    if (hits.size > MAX_ENTRIES) hits.clear();
  }
  const key = area + ':' + ip;
  const state = hits.get(key);
  const record = state && state.until > now ? state : { count: 0, until: now + windowMs };
  record.count += 1;
  hits.set(key, record);
  res.setHeader('X-RateLimit-Limit',String(maxRequests));
  if (record.count > maxRequests) {
    res.setHeader('Retry-After',String(Math.max(1,Math.ceil((record.until-now)/1000))));
    res.status(429).json({success:false,message:'طلبات كثيرة خلال وقت قصير. حاول لاحقًا.'});
    return false;
  }
  return true;
}
