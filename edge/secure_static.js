// 静的サイトの入口（markdown-viewer.net・ISSUE-946 / S0096。goen.cloud・ktq-dx.com と同じ作り）
// - http で来たら https へ 301 で移す
// - ブラウザ向けの安全の設定（HSTS・枠に入れない・種類を推測させない・Referrer-Policy）を全部の応答に付ける
// 中身は今までどおり assets（各サイトのフォルダ・_redirects・404.html）から返す
const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Content-Security-Policy": "frame-ancestors 'self'",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return new Response(null, { status: 301, headers: { Location: url.toString(), ...SECURITY_HEADERS } });
    }
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) out.headers.set(k, v);
    return out;
  },
};
