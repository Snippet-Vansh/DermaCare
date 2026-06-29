import { Router } from 'express'
import jwt from 'jsonwebtoken'
import auth, { JWT_SECRET } from '../middleware/auth.js'
import { getModel, findUserByEmail, findUserById, createUser } from '../store.js'

const router = Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    const Model = getModel()
    if (Model) {
      const exists = await Model.findOne({ email })
      if (exists) return res.status(400).json({ message: 'Email already in use' })
      const user = await Model.create({ name, email, password })
      const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })
      return res.status(201).json({ token, user: { id: user._id, name, email } })
    }
    if (findUserByEmail(email)) {
      return res.status(400).json({ message: 'Email already in use' })
    }
    const user = createUser(name, email, password)
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' })
    res.status(201).json({ token, user: { id: user.id, name, email } })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const Model = getModel()
    if (Model) {
      const user = await Model.findOne({ email })
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid credentials' })
      }
      const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })
      return res.json({ token, user: { id: user._id, name: user.name, email } })
    }
    const user = findUserByEmail(email)
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { id: user.id, name: user.name, email } })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/me', auth, async (req, res) => {
  const Model = getModel()
  if (Model) {
    const user = await Model.findById(req.user.id).select('-password')
    return res.json({ user })
  }
  const user = findUserById(req.user.id)
  if (!user) return res.status(404).json({ message: 'User not found' })
  res.json({ user: { id: user.id, name: user.name, email } })
})

export default router
