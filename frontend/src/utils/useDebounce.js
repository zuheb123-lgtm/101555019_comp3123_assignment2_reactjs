import { useEffect, useState } from 'react'

// waits until the user stops typing for `delay` ms before giving the new value
// (so we dont call the search api on every single key press)
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
