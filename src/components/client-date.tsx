'use client';

import { useState, useEffect } from 'react';

export function ClientDate() {
  const [date, setDate] = useState<string>('');

  useEffect(() => {
    setDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  if (!date) {
    return null;
  }

  return <>{date}</>;
}
