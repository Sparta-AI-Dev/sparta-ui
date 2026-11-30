import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: '/sparta-ui/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html'),
        contact: resolve(root, 'contact/index.html'),
        brand: resolve(root, 'brand/index.html'),
        dataMaturity: resolve(root, 'assessments/data-maturity/index.html'),
        aiReadiness: resolve(root, 'assessments/ai-readiness/index.html'),
        cloudAmplify: resolve(root, 'case-studies/cloud-amplify/index.html'),
        marketingAttribution: resolve(root, 'case-studies/marketing-attribution/index.html'),
        tradeReconciliation: resolve(root, 'case-studies/trade-reconciliation/index.html'),
      },
    },
  },
  define: {
    __FORMSPREE_ENDPOINT__: JSON.stringify(process.env.VITE_FORMSPREE_ENDPOINT ?? ''),
  },
})
