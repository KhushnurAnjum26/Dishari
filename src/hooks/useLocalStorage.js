import { useState, useEffect } from 'react'

// Works like useState, but also saves the value in the browser's localStorage,
// so it is still there after a page refresh.
//
// Usage: const [users, setUsers] = useLocalStorage('dishari-users', startingUsers)
function useLocalStorage(key, initialValue) {
  // 1. When the app starts, load the saved value if there is one.
  //    The function inside useState runs only once, on the first render.
  const [value, setValue] = useState(() => {
    try {
      const savedText = localStorage.getItem(key)
      if (savedText !== null) {
        return JSON.parse(savedText)
      }
    } catch {
      // The saved text was broken, or storage is blocked. Fall back to the start value.
    }
    return initialValue
  })

  // 2. Every time the value changes, save it again.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked. The app still works; changes just won't be saved.
    }
  }, [key, value])

  // 3. Return the same pair that useState returns.
  return [value, setValue]
}

export default useLocalStorage