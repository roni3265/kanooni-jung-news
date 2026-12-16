// Cloudflare Pages Function: GitHub login shuru karta hai (Decap CMS ke liye)
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const redirect = new URL("https://github.com/login/oauth/authorize");
  redirect.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  redirect.searchParams.set("redirect_uri", url.origin + "/api/callback");
  redirect.searchParams.set("scope", "repo,user");
  redirect.searchParams.set("state", state);
  return new Response(null, {
    status: 302,
    headers: {
      Location: redirect.toString(),
      "Set-Cookie": `oauth_state=${state}; HttpOnly; Secure; Path=/; SameSite=Lax; Max-Age=600`
    }
  });
}
