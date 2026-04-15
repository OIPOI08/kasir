let cart: any[] = []
let listeners: Function[] = []

export const getCart = () => cart

export const subscribe = (fn: Function) => {
  listeners.push(fn)
}

const notify = () => {
  listeners.forEach(fn => fn(cart))
}

export const addToCart = (product: any) => {
  const exist = cart.find(i => i.id === product.id)

  if (exist) {
    cart = cart.map(i =>
      i.id === product.id ? { ...i, qty: i.qty + 1 } : i
    )
  } else {
    cart.push({ ...product, qty: 1 })
  }

  notify()
}

export const removeFromCart = (id: string) => {
  cart = cart.filter(i => i.id !== id)
  notify()
}

export const clearCart = () => {
  cart = []
  notify()
}