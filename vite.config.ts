import { defineConfig, loadEnv, type Plugin, type Connect } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isDemo = (env.VITE_DEMO_MODE ?? process.env.VITE_DEMO_MODE) === 'true'
  const rawSubpath = env.VITE_DEMO_SUBPATH ?? process.env.VITE_DEMO_SUBPATH ?? '/demo/smart-pos/'
  const normalizedBaseNoSlash = `/${rawSubpath.replace(/^\/+|\/+$/g, '')}`
  const normalizedBaseWithSlash = `${normalizedBaseNoSlash}/`

  // Redirect '/' and trailing-slash-free subpath requests before Vite's built-in base middleware runs
  const demoRedirectPlugin = (): Plugin => {
    const attachRedirect = (middlewares: Connect.Server) => {
      middlewares.use((req, res, next) => {
        const rawUrl = req.url || '/'
        const qIdx = rawUrl.indexOf('?')
        const pathname = qIdx === -1 ? rawUrl : rawUrl.slice(0, qIdx)
        const queryString = qIdx === -1 ? '' : rawUrl.slice(qIdx)

        if (pathname === '/' || pathname === normalizedBaseNoSlash) {
          res.writeHead(302, { Location: `${normalizedBaseWithSlash}${queryString}` })
          res.end()
          return
        }
        next()
      })
    }

    return {
      name: 'demo-base-redirect',
      configureServer(server) {
        attachRedirect(server.middlewares)
      },
      configurePreviewServer(server) {
        attachRedirect(server.middlewares)
      },
    }
  }

  return {
    base: isDemo ? normalizedBaseWithSlash : '/',
    plugins: [react(), ...(isDemo ? [demoRedirectPlugin()] : [])],
    server: {
      hmr: { host: 'localhost', port: 5173, protocol: 'ws' },
    },
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') },
    },
    build: {
      sourcemap: false,
      target: 'es2020',
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: {
            // Vendor chunks
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-ui': ['@radix-ui/react-dialog', '@radix-ui/react-popover'],
            'vendor-utils': ['axios', 'jsbarcode', 'xlsx'],
            'vendor-date': ['date-fns', 'react-day-picker'],
            'vendor-charts': ['recharts'],
            // Feature chunks
            'modal-components': [
              './src/components/modals/ProductFormModal.tsx',
              './src/components/modals/CustomerFormModal.tsx',
              './src/components/modals/DeleteConfirmationModal.tsx',
              './src/components/modals/QuickAddCustomerModal.tsx',
              './src/components/modals/QuickAddProductModal.tsx',
            ],
            'ui-components': [
              './src/components/ui/SearchableSelect.tsx',
              './src/components/ui/DatePicker.tsx',
              './src/components/ui/Pagination.tsx',
              './src/components/ui/SortButton.tsx',
              './src/components/ui/ViewToggle.tsx',
            ],
          },
        },
      },
    },
  }
})
