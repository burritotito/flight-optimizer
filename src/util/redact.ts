/** Remove secrets from any string that might be logged, stored or exported. */
const SECRET_PARAM = /([?&](?:api_key|apikey|key|token|access_token)=)[^&#\s"']+/gi;
const JSON_SECRET = /("(?:api_key|apikey|access_token)"\s*:\s*")[^"]*(")/gi;

export function redact(s: string, extraSecrets: (string | undefined)[] = []): string {
  let out = s.replace(SECRET_PARAM, '$1REDACTED').replace(JSON_SECRET, '$1REDACTED$2');
  for (const secret of [...extraSecrets, process.env.SERPAPI_API_KEY]) {
    if (secret && secret.length >= 6) out = out.split(secret).join('REDACTED');
  }
  return out;
}

/** Deep-redact an object (used before persisting raw payloads). */
export function redactObject<T>(o: T): T {
  return JSON.parse(redact(JSON.stringify(o))) as T;
}
