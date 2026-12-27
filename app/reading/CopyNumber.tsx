'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import styles from './reading.module.css';

// Clipboard API requires a secure context and may be blocked by in-app
// browsers. Keep a selectable read-only value as a manual-copy fallback.
export default function CopyNumber({ number, display }: { number: string; display: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(number);
      setStatus('copied');
    } catch {
      input.current?.focus();
      input.current?.select();
      setStatus('manual');
    }
  }

  return (
    <div className={styles.copy}>
      <div className={styles.copyRow}>
        <input aria-label="GCash number" readOnly value={display} ref={input}
          inputMode="none" onFocus={event => event.currentTarget.select()} />
        <button type="button" onClick={copy}>
          {status === 'copied' ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />}
          {status === 'copied' ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className={styles.copyStatus} role="status">
        {status === 'copied' ? 'Nakopya na ang GCash number.' : status === 'manual' ? 'Piliin at kopyahin ang number sa taas.' : 'I-tap ang Copy para sa number.'}
      </p>
    </div>
  );
}
