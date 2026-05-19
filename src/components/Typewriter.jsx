import { useEffect, useMemo, useState } from 'react';

export default function Typewriter({ words }) {
  const safeWords = useMemo(() => words.filter(Boolean), [words]);
  const [wordIndex, setWordIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (safeWords.length === 0) return undefined;

    const currentWord = safeWords[wordIndex];
    const isWordComplete = letterIndex === currentWord.length;
    const isWordEmpty = letterIndex === 0;
    const delay = isDeleting ? 42 : isWordComplete ? 1100 : 72;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && isWordComplete) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && isWordEmpty) {
        setIsDeleting(false);
        setWordIndex((value) => (value + 1) % safeWords.length);
        return;
      }

      setLetterIndex((value) => value + (isDeleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isDeleting, letterIndex, safeWords, wordIndex]);

  const currentWord = safeWords[wordIndex] || '';

  return (
    <span className="gradient-text inline-flex min-w-[13ch] items-center">
      {currentWord.slice(0, letterIndex)}
      <span className="ml-1 inline-block h-8 w-[3px] animate-pulse bg-cyan-200 sm:h-10" />
    </span>
  );
}
