import { useEffect, useState } from 'react';

// 히어로 섹션(#top)이 화면에서 완전히 벗어나면 true
export default function useHeroPassed() {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return undefined;
    const io = new IntersectionObserver(([entry]) => setPassed(!entry.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return passed;
}
