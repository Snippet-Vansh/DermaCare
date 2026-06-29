import mongoose from 'mongoose'
import User from './models/User.js'

const memoryStore = []
let nextId = 1

export function getModel() {
  return mongoose.connection.readyState === 1 ? User : null
}

export function getStore() {
  return getModel() ? null : memoryStore
}

export function createUser(name, email, password) {
  const user = { id: String(nextId++), name, email, password, scans: [] }
  memoryStore.push(user)
  return user
}

export function findUserByEmail(email) {
  return memoryStore.find((u) => u.email === email)
}

export function findUserById(id) {
  return memoryStore.find((u) => u.id === id)
}
