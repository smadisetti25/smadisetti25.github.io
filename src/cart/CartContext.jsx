import { createContext, useContext, useEffect, useState } from 'react'

// Gemockter Warenkorb – kein Backend, Speicherung nur lokal im Browser
const CartContext = createContext(null)
const KEY = 'madisetti-cart'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* Speicher nicht verfügbar – Warenkorb bleibt nur im Arbeitsspeicher */
    }
  }, [items])

  const add = (id) => setItems((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 }))
  const setQty = (id, qty) =>
    setItems((s) => {
      const next = { ...s }
      if (qty <= 0) delete next[id]
      else next[id] = qty
      return next
    })
  const clear = () => setItems({})
  const count = Object.values(items).reduce((a, b) => a + b, 0)

  return (
    <CartContext.Provider value={{ items, add, setQty, clear, count }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
