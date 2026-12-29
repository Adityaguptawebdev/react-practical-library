// Practice only: a real app must send the password to a backend and store its hash.
export function getUsers() {
  return JSON.parse(localStorage.getItem('users')) || []
}

export function saveUser(user) {
  localStorage.setItem('users', JSON.stringify([...getUsers(), user]))
}
