import test from 'node:test';
import assert from 'node:assert/strict';
import { configFromEnv } from '../src/config.js';
import { createProviders } from '../src/providers.js';

const event = { kind: 'chat', nickname: '시청자', message: '안녕' };
test('free mode uses only loopback inference even with paid credentials present', async t => {
  const config = configFromEnv({ APP_MODE: 'local', OPENAI_API_KEY: 'unused', TTS_ENABLED: 'false' });
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push(String(url));
    const body = JSON.parse(options.body);
    assert.equal(body.options.num_gpu, 0);
    assert.equal(body.think, false);
    assert.equal(body.stream, false);
    assert.equal(body.model, 'qwen3:1.7b');
    return Response.json({ done: true, message: { content: JSON.stringify({ reply: '왔구나.', emotion: 'neutral', emotion_score: 0.2 }) } });
  });
  const provider = createProviders(config);
  assert.equal((await provider.reply(event, [])).reply, '왔구나.');
  assert.equal(await provider.speech('왔구나.'), null);
  assert.deepEqual(calls, ['http://127.0.0.1:11434/api/chat']);
});
test('free mode rejects remote hosts and paid TTS configuration', () => {
  assert.throws(() => configFromEnv({ APP_MODE: 'local', OLLAMA_URL: 'https://example.com' }));
  assert.throws(() => configFromEnv({ APP_MODE: 'local', TTS_PROVIDER: 'openai' }));
});
test('local missing models, invalid responses and cancellation fail without fallback', async t => {
  const provider = createProviders(configFromEnv({ APP_MODE: 'local' }));
  t.mock.method(globalThis, 'fetch', async () => new Response('private body', { status: 404 }));
  await assert.rejects(provider.reply(event, []), /모델이 없습니다/);
  t.mock.method(globalThis, 'fetch', async () => Response.json({ done: true, message: { content: 'invalid' } }));
  await assert.rejects(provider.reply(event, []), /응답 형식/);
  t.mock.method(globalThis, 'fetch', async (_url, options) => { options.signal.throwIfAborted(); });
  const controller = new AbortController(); controller.abort();
  await assert.rejects(provider.reply(event, [], controller.signal), { name: 'AbortError' });
});
