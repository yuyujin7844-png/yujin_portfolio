import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/yujin_portfolio/leucos/',
  // 피그마에서 내려받은 이미지/아이콘(assets/img, assets/ic)을 그대로 정적 파일로 사용
  publicDir: 'assets',
  build: {
    // 멀티 페이지: 메인(/) + 세트 구매(/detail/)
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        detail: fileURLToPath(new URL('./detail/index.html', import.meta.url)),
      },
    },
  },
})
