let role = "admin"

let listeners: any[] = []

export const setRole = (newRole: string) => {
  role = newRole
  listeners.forEach(cb => cb(role))
}

export const getRole = () => role

export const subscribeRole = (cb: any) => {
  listeners.push(cb)
}