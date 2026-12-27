import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  base: '/yujin_portfolio/only/',
  // 피그마에서 내려받은 이미지/아이콘(assets/img, assets/ic)을 그대로 정적 파일로 사용
  publicDir: 'assets',
  build: {
    rollupOptions: {
      // 메인(/) · 제품(/products/) · 기프트(/gift/) 세 페이지
      input: { main: page('./index.html'), products: page('./products/index.html'), gift: page('./gift/index.html') },
    },
  },
});
