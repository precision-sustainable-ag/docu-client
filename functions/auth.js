export async function onRequestGet(context) {
  const {env, request} = context;
  const clientId = env.GITHUB_OAUTH_CLIENT_ID;

  if (!clientId) {
    return new Response(
      'GITHUB_OAUTH_CLIENT_ID is not configured.',
      {status: 500},
    );
  }

  const requestUrl = new URL(request.url);
  const state = crypto.randomUUID();
  const authorizeUrl = new URL(
    'https://github.com/login/oauth/authorize',
  );

  authorizeUrl.searchParams.set('client_id', clientId);
  authorizeUrl.searchParams.set(
    'redirect_uri',
    new URL('/callback', requestUrl.origin).toString(),
  );
  authorizeUrl.searchParams.set('scope', 'public_repo');
  authorizeUrl.searchParams.set('state', state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorizeUrl.toString(),
      'Set-Cookie':
        `decap_oauth_state=${state}; Path=/; HttpOnly; Secure; ` +
        'SameSite=Lax; Max-Age=600',
    },
  });
}
