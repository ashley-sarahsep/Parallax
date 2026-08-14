/**
 * useGenerate — the streaming-generation state machine used by every output.
 *
 * Exposes the live streamed text (for the progressive reading view), a streaming
 * flag (the editor is read-only until it clears), and an error. `generate`
 * resolves with the complete text so the caller can persist a version.
 */
import { useCallback, useState } from 'react';
import { streamGeneration } from '../services/ai';

export function useGenerate() {
  const [streaming, setStreaming] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState(null);

  const generate = useCallback(async ({ system, user, maxTokens }) => {
    setStreaming(true);
    setText('');
    setError(null);
    try {
      return await streamGeneration({ system, user, maxTokens, onChunk: setText });
    } catch (err) {
      setError(err?.message || 'Generation failed. Check your API key and try again.');
      throw err;
    } finally {
      setStreaming(false);
    }
  }, []);

  const reset = useCallback(() => {
    setText('');
    setError(null);
  }, []);

  return { streaming, text, error, generate, reset };
}
