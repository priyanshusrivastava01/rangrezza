import { useEffect } from 'react';

export default function Preloader({ onComplete }) {
  useEffect(() => {
    onComplete?.();
  }, [onComplete]);

  return null;
}
