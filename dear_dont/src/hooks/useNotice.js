import { createContext, useContext } from 'react';

export const NoticeContext = createContext(() => {});

// 아직 화면이 없는 버튼을 눌렀을 때 안내 문구를 띄우는 함수
export default function useNotice() {
  return useContext(NoticeContext);
}
