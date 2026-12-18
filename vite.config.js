
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [
<<<<<<< HEAD
    react({
      babel: {
        presets: [reactCompilerPreset()],
      },
    }),
    tailwindcss(),
=======
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] })
>>>>>>> dcca1900879aaf5fa97cf1b10c8441b199060ca3
  ],
})
