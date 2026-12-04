import React from 'react';

/** Questions mark their key word as *word*; render it as <mark>. */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.length > 2 && part.startsWith('*') && part.endsWith('*')
          ? <mark key={i}>{part.slice(1, -1)}</mark>
          : part
      )}
    </>
  );
}
