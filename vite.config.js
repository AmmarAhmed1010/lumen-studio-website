import { authPlugin } from './server/auth-plugin.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({ plugins: [authPlugin(), react(), tailwindcss()] })
