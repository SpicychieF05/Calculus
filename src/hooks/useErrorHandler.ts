import {useCallback, useState} from 'react';

export const useErrorHandler = () => {
  const [message, setMessage] = useState<string | null>(null);

  const showError = useCallback((text: string) => {
    setMessage(text);
  }, []);

  const dismiss = useCallback(() => setMessage(null), []);

  return {
    message,
    hasError: Boolean(message),
    showError,
    dismiss,
  };
};
