import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/yujin_portfolio/green_dentist/',
  // 피그마에서 내려받은 이미지/아이콘(assets/img, assets/ic)을 그대로 정적 파일로 사용
  publicDir: 'assets',
});
