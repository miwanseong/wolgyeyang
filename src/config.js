import path from 'node:path';
export function configFromEnv(env = process.env) {
  const number = (name, fallback, min, max) => {
    const n = Number(env[name] ?? fallback);
    if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${name}: ${min}~${max} 사이 숫자가 필요합니다.`);
    return n;
  };
  const mode = env.APP_MODE || 'demo';
  if (!['demo', 'live', 'local'].includes(mode)) throw new Error('APP_MODE must be demo, live or local');
  const tts = env.TTS_ENABLED === 'false' ? 'none' : (env.TTS_PROVIDER || (mode === 'local' ? 'none' : 'naver'));
  if (!['naver', 'openai', 'none'].includes(tts)) throw new Error('Invalid TTS_PROVIDER');
  if (mode === 'local' && tts !== 'none') throw new Error('무료 로컬 모드에서는 TTS_PROVIDER=none을 사용하세요. 로컬 음성은 다음 단계에서 연결합니다.');
  const ollamaURL = env.OLLAMA_URL || 'http://127.0.0.1:11434';
  const localURL = new URL(ollamaURL);
  if (mode === 'local' && (localURL.protocol !== 'http:' || !['localhost', '127.0.0.1', '[::1]'].includes(localURL.hostname) || localURL.username || localURL.password)) throw new Error('로컬 AI 주소는 이 PC의 HTTP 주소만 사용할 수 있습니다.');
  return { mode, tts, ollamaURL, localModel: env.OLLAMA_MODEL || 'qwen3:1.7b', port: number('PORT', 3000, 1024, 65535),
    model: env.OPENAI_MODEL || 'gpt-5.6-luna',
    idleMs: number('IDLE_SECONDS', 45, 15, 3600) * 1000,
    dailyLimit: number('DAILY_TURN_LIMIT', 200, 1, 10000),
    cooldownMs: number('USER_COOLDOWN_SECONDS', 4, 0, 120) * 1000,
    queueLimit: 30, maxAgeMs: 90000, playbackTimeoutMs: 60000,
    dataDir: path.resolve(env.DATA_DIR || '.runtime'), env };
}
