import { instructions, emotions } from './persona.js';

// Fixed local-only endpoint: this path never uses a hosted inference provider.
export function createLocalProvider(config, validateReply) {
  return {
    async reply(event, history = [], signal) {
      let response;
      try {
        response = await fetch(new URL('/api/chat', config.ollamaURL), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.any([signal, AbortSignal.timeout(120000)].filter(Boolean)),
          body: JSON.stringify({
            model: config.localModel, stream: false, think: false, keep_alive: '2m',
            options: { num_ctx: 2048, num_predict: 240, temperature: 0.7, num_gpu: 0 },
            format: {
              type: 'object', required: ['reply', 'emotion', 'emotion_score'],
              properties: { reply: { type: 'string', maxLength: 180 },
                emotion: { type: 'string', enum: emotions },
                emotion_score: { type: 'number', minimum: 0, maximum: 1 } }
            },
            messages: [{ role: 'system', content: instructions },
              ...history.slice(-3).flatMap(h => [
                { role: 'user', content: JSON.stringify(h.event) },
                { role: 'assistant', content: h.reply }
              ]), { role: 'user', content: JSON.stringify(event) }]
          })
        });
      } catch (error) {
        if (signal?.aborted) throw error;
        throw new Error('로컬 AI 연결 실패 또는 시간 초과. Ollama 실행과 메모리 여유를 확인하세요.');
      }
      if (!response.ok) {
        await response.body?.cancel();
        throw new Error(response.status === 404
          ? '로컬 모델이 없습니다. ollama pull qwen3:1.7b를 실행하세요. 모델을 바꿨다면 해당 모델을 받으세요.'
          : '로컬 AI 요청 실패. Ollama 실행 상태와 사용 가능한 메모리를 확인하세요.');
      }
      const data = await response.json();
      if (!data.done || data.done_reason === 'length') throw new Error('로컬 AI 답변이 중간에 끝났습니다. 다시 시도하세요.');
      try { return validateReply(JSON.parse(data.message?.content)); }
      catch { throw new Error('로컬 AI 응답 형식이 올바르지 않습니다. 다시 시도하세요.'); }
    }
  };
}
