import { useEffect } from 'react';

const APP_NAME = 'Chronicle';

/** Sets the browser tab title to "<part> · <part> · Chronicle", skipping empty parts. */
export function useDocumentTitle(...parts: (string | null | undefined | false)[]) {
  const title = [...parts, APP_NAME].filter(Boolean).join(' · ');

  useEffect(() => {
    document.title = title;
  }, [title]);
}
