function getStateCookie(request) {
  const cookieHeader = request.headers.get('Cookie') ?? '';
  const stateCookie = cookieHeader
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('decap_oauth_state='));

  return stateCookie?.slice('decap_oauth_state='.length);
}

function authResponse(payload) {
  const message = JSON.stringify({
    token: payload.access_token,
    provider: 'github',
  }).replaceAll('<', '\\u003c');

  return new Response(
    `<!doctype html>
<html lang="en">
  <body>
    <script>
      window.opener.postMessage(
        'authorization:github:success:' + ${JSON.stringify(message)},
        '*'
      );
      window.close();
    </script>
  </body>
</html>`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Set-Cookie':
          'decap_oauth_state=; Path=/; HttpOnly; Secure; ' +
          'SameSite=Lax; Max-Age=0',
      },
    },
  );
}

export async function onRequestGet(context) {
  const {env, request} = context;
  const requestUrl = new URL(request.url);
  const state = requestUrl.searchParams.get('state');
  const code = requestUrl.searchParams.get('code');

  if (!state || state !== getStateCookie(request)) {
    return new Response('OAuth state validation failed.', {status: 400});
  }

  if (!code) {
    return new Response('GitHub did not return an authorization code.', {
      status: 400,
    });
  }

  const clientId = env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = env.GITHUB_OAUTH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return new Response(
      'GitHub OAuth environment variables are not configured.',
      {status: 500},
    );
  }

  const tokenResponse = await fetch(
    'https://github.com/login/oauth/access_token',
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: new URL('/callback', requestUrl.origin).toString(),
      }),
    },
  );

  if (!tokenResponse.ok) {
    return new Response(
      `GitHub token exchange failed (${tokenResponse.status}).`,
      {status: 502},
    );
  }

  const payload = await tokenResponse.json();

  if (!payload.access_token) {
    return new Response(
      `GitHub token exchange failed: ${payload.error_description ?? payload.error ?? 'Unknown error'}`,
      {status: 400},
    );
  }

  return authResponse(payload);
}
