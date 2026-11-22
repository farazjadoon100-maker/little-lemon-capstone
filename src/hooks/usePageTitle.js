import { useEffect } from 'react'

// Gives each page its own browser tab title (helps screen-reader users know where they are).
function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | Little Lemon`
  }, [title])
}

export default usePageTitle
