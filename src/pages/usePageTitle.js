import { useEffect } from 'react'

// WCAG 2.4.2: jede Seite hat einen eindeutigen Titel
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} – MadisettiStudio`
  }, [title])
}
