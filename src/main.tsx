import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'

const root = document.getElementById('root')!
// The built page already contains the rendered HTML (see scripts/prerender.mjs), so React
// picks it up instead of drawing it again. In dev the root is empty, so render normally.
if (root.hasChildNodes()) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
