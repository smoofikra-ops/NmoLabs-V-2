import type { Request, Response } from 'express';
import { protectPublicPost } from './_security';

// The public KYC/request form is not an authenticated admin endpoint.
// Validation here is limited to safe transport constraints until the
// upstream field schema and its consent rules are verified.
export default async function handler(req: Request, res: Response) {
  if (!protectPublicPost(req,res,'kyc-submit',8,15*60_000)) return;

  const scriptUrl = process.env.KYC_GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    console.error('[kyc-submit] Upstream is not configured');
    return res.status(503).json({success:false,message:'الخدمة غير متاحة مؤقتًا.'});
  }
  let endpoint: URL;
  try {
    endpoint = new URL(scriptUrl);
    if (endpoint.protocol !== 'https:' || endpoint.hostname !== 'script.google.com' || !endpoint.pathname.endsWith('/exec') || endpoint.username || endpoint.password) throw new Error('invalid');
  } catch {
    console.error('[kyc-submit] Upstream configuration invalid');
    return res.status(503).json({success:false,message:'الخدمة غير متاحة مؤقتًا.'});
  }

  const payload=req.body;
  if (!payload || typeof payload!=='object' || Array.isArray(payload)) {
    return res.status(400).json({success:false,message:'البيانات المرسلة غير صحيحة.'});
  }
  if (Object.keys(payload).length > 100) {
    return res.status(400).json({success:false,message:'عدد الحقول أكبر من المسموح.'});
  }
  // Reject executable-looking prototype pollution keys before forwarding JSON.
  if (Object.keys(payload).some(key => ['__proto__','constructor','prototype'].includes(key))) {
    return res.status(400).json({success:false,message:'البيانات المرسلة غير صحيحة.'});
  }
  const controller=new AbortController();
  const timeoutId=setTimeout(()=>controller.abort(),15000);
  try {
    const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
    if (!response.ok) {
      console.warn('[kyc-submit] Upstream unavailable',{status:response.status});
      return res.status(502).json({success:false,message:'تعذر حفظ الطلب حاليًا. حاول مرة ثانية.'});
    }
    const upstreamText=await response.text();
    if (upstreamText.length>32_768) throw new Error('unexpected response size');
    let data:any;
    try { data=JSON.parse(upstreamText); } catch { throw new Error('unexpected response format'); }
    if (data?.success!==true) {
      console.warn('[kyc-submit] Upstream declined request');
      return res.status(502).json({success:false,message:'ما قدرنا نحفظ الطلب حاليًا. حاول مرة ثانية.'});
    }
    // Never return or log raw third-party output or customer-submitted sensitive fields.
    return res.status(200).json({
      success:true,
      submission_id:typeof data.submission_id==='string'?data.submission_id.slice(0,120):typeof payload.submission_id==='string'?payload.submission_id.slice(0,120):undefined,
      row_number:Number.isSafeInteger(data.row_number)&&data.row_number>=0?data.row_number:undefined,
      message:'تم استلام الطلب بنجاح.',
    });
  } catch (error:any) {
    console.warn('[kyc-submit] Request failed',{type:error?.name==='AbortError'?'timeout':'upstream_error'});
    return res.status(502).json({success:false,message:error?.name==='AbortError'?'انتهت مهلة الاتصال. حاول مرة ثانية.':'تعذر الاتصال بالخدمة حاليًا.'});
  } finally {clearTimeout(timeoutId);}
}
