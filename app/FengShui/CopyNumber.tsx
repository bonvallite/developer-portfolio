'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import styles from './reading.module.css';

// The code-style input displays the exact 11 local digits, not a spaced
// presentation value. Use the modern clipboard API first; in-app browsers
// may reject it, so attempt a user-initiated legacy copy and leave the
// number selected for manual copy if both mechanisms fail. No false success.
export default function CopyNumber({ number }: { number: string }) {
  const input = useRef<HTMLInputElement>(null);
  const iconButton = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(number);
      setStatus('copied');
      return;
    } catch {
      const field = input.current;
      if (!field) {
        setStatus('manual');
        return;
      }
      field.focus();
      field.select();
      field.setSelectionRange(0, number.length);
      try {
        if (document.execCommand('copy')) {
          setStatus('copied');
          iconButton.current?.focus();
          return;
        }
      } catch {
        // Some mobile browser contexts also block the legacy command.
      }
      setStatus('manual');
    }
  }

  return (
    <div className={styles.copy}>
      <div className={styles.copyRow}>
        <input aria-label="GCash number" readOnly value={number} ref={input}
          inputMode="none" onFocus={event => event.currentTarget.select()} />
        <button type="button" aria-label="Copy GCash number" title="Copy GCash number"
          ref={iconButton} onClick={copy} data-copied={status === 'copied'}>
          {status === 'copied' ? <Check aria-hidden="true" size={21} /> : <Copy aria-hidden="true" size={21} />}
        </button>
      </div>
      <p className={styles.copyStatus} role="status">
        {status === 'copied' ? 'Nakopya na ang GCash number.' : status === 'manual' ? 'Pindutin nang matagal ang number at piliin ang Copy.' : 'I-tap ang copy icon.'}
      </p>
    </div>
  );
}
