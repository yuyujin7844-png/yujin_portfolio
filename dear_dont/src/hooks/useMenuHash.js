import { useEffect, useRef, useState } from 'react';
import { DONUTS } from '../data/menu.js';

const readHash = () => {
  const id = window.location.hash.slice(1);
  return Object.hasOwn(DONUTS, id) ? id : null;
};

// 열린 메뉴를 주소(#cookie-cream)로 기억한다
// → 휴대폰의 뒤로 가기로 모달을 닫을 수 있고, 메인에서 특정 메뉴를 바로 열 수 있다
export default function useMenuHash() {
  const [openId, setOpenId] = useState(readHash);
  const openedHere = useRef(false);

  useEffect(() => {
    const onChange = () => {
      const id = readHash();
      if (!id) openedHere.current = false;
      setOpenId(id);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const open = (id) => {
    openedHere.current = true;
    window.location.hash = id;
  };

  const close = () => {
    if (openedHere.current) {
      window.history.back();
      return;
    }
    // 주소로 바로 들어온 경우에는 이전 페이지로 나가지 않게 주소만 정리
    window.history.replaceState(null, '', window.location.pathname);
    setOpenId(null);
  };

  return { openId, open, close };
}
