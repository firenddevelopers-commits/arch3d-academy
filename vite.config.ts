import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

const isSingleFile = process.env.SINGLEFILE === '1'
const isGitHubPages = process.env.GITHUB_PAGES === '1'

export default defineConfig({
  base: isGitHubPages ? '/arch3d-academy/' : './',
  plugins: isSingleFile ? [react(), viteSingleFile()] : [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    ...(isSingleFile
      ? {
          assetsInlineLimit: 100000000,
          cssCodeSplit: false,
        }
      : {}),
  },
})
