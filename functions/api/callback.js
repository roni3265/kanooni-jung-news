// Cloudflare Pages Function: GitHub se wapas aane par token leke Decap CMS ko deta hai
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = (request.headers.get("Cookie") || "").match(/oauth_state=([^;]+)/);
  if (!code || !state || !cookie || cookie[1] !== state) {
    return new Response("Login fail hua (state mismatch). Dobara koshish karein.", { status: 400 });
  }
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code
    })
  });
  const data = await res.json();
  const ok = !!data.access_token;
  const payload = JSON.stringify(ok ? { token: data.access_token, provider: "github" } : { error: data.error || "unknown" });
  const msg = `authorization:github:${ok ? "success" : "error"}:${payload}`;
  const html = `<!doctype html><meta charset="utf-8"><body><script>
(function () {
  function receive(e) {
    window.opener.postMessage(${JSON.stringify(msg)}, e.origin);
    window.removeEventListener("message", receive, false);
  }
  window.addEventListener("message", receive, false);
  window.opener.postMessage("authorizing:github", "*");
})();
</script></body>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Set-Cookie": "oauth_state=; Max-Age=0; Path=/; HttpOnly; Secure"
    }
  });
}
