import { useEffect, useRef  } from 'react';
import type {RefObject} from 'react';

interface UseClickOutsideOptions {
  onClose: () => void;
  enabled?: boolean;
}

export function useClickOutside<T extends HTMLElement = HTMLDivElement>({
  onClose,
  enabled = true,
}: UseClickOutsideOptions): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!enabled) {
return;
}

    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
onClose();
}
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose, enabled]);

  return ref;
}
