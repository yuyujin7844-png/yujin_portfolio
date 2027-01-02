import { useEffect, useRef, useState } from 'react';

// 요소가 화면 아래쪽 20% 선을 넘어 들어오면 한 번만 true가 되는 훅
export default function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -20% 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return [ref, inView];
}
