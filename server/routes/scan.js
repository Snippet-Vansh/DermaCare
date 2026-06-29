import { Router } from 'express'
import auth from '../middleware/auth.js'
import { getModel, findUserById } from '../store.js'

const router = Router()

const mockAnalyze = () => ({
  diagnosis: 'Acne Vulgaris detected with mild inflammation on the forehead and chin areas.',
  conditions: ['Acne Vulgaris', 'Mild Inflammation', 'Excess Sebum Production'],
  medicines: [
    { name: 'Benzoyl Peroxide 2.5%', dosage: 'Apply once daily at night', info: 'Reduces bacteria and unclogs pores' },
    { name: 'Salicylic Acid Serum', dosage: 'Apply twice daily', info: 'Exfoliates dead skin and reduces inflammation' },
    { name: 'Niacinamide 5%', dosage: 'Apply after cleanser', info: 'Regulates sebum and strengthens skin barrier' },
  ],
  routine: [
    { time: 'Morning', task: 'Gentle cleanser → Niacinamide serum → Oil-free moisturizer → SPF 50 sunscreen' },
    { time: 'Evening', task: 'Double cleanse → Salicylic acid serum → Benzoyl peroxide (spot treat) → Light moisturizer' },
    { time: 'Weekly', task: 'Clay mask once a week | Exfoliate with AHA/BHA twice a week | Change pillowcases' },
  ],
  precautions: [
    'Avoid touching your face throughout the day',
    'Do not pop or squeeze pimples (causes scarring)',
    'Use non-comedogenic products only',
    'Drink 8+ glasses of water daily',
    'Reduce dairy and high-glycemic foods',
    'Wash face after sweating/exercise',
  ],
})

router.post('/analyze', auth, async (req, res) => {
  try {
    const result = mockAnalyze()
    const Model = getModel()
    if (Model) {
      const user = await Model.findById(req.user.id)
      user.scans.push({
        diagnosis: result.diagnosis,
        conditions: result.conditions,
        medicines: result.medicines,
        routine: result.routine,
      })
      await user.save()
      return res.json(result)
    }
    const user = findUserById(req.user.id)
    if (user) {
      user.scans.push({
        diagnosis: result.diagnosis,
        conditions: result.conditions,
        medicines: result.medicines,
        routine: result.routine,
        createdAt: new Date(),
      })
    }
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/history', auth, async (req, res) => {
  const Model = getModel()
  if (Model) {
    const user = await Model.findById(req.user.id)
    return res.json({ scans: user.scans.reverse() })
  }
  const user = findUserById(req.user.id)
  res.json({ scans: user ? user.scans.reverse() : [] })
})

export default router
