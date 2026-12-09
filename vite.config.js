import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Local development server. Vite defaults to localhost unless --host is supplied.
export default defineConfig({
  plugins: [react()],
})
