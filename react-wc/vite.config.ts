import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ReactCounterWC',
      fileName: 'react-counter-wc',
      formats: ['es', 'umd'],
    },
    // rollupOptions: {
    //   external: ['react', 'react-dom', 'react/jsx-runtime'],
    //   output: {
    //     globals: {
    //       react: 'React',
    //       'react-dom': 'ReactDOM',
    //       'react/jsx-runtime': 'jsxRuntime',
    //     },
    //   },
    // },
    sourcemap: true,
  },
})
