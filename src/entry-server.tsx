// Build-time only: renders the page to HTML so crawlers and link previews can read the
// content without running JavaScript. scripts/prerender.mjs puts the result in dist/index.html.
import { renderToString } from 'react-dom/server'
import App from './App'

export function render() {
  return renderToString(<App />)
}
