import { Router } from 'express'
import { validateBody, validateParams } from '../middleware/validation.js'
import { z } from 'zod/v3'

const createHabitSchema = z.object({
  name: z.string(),
})
const completeParamsSchema = z.object({
  id: z.string().max(3),
})

const router = Router()

router.get('/', (req, res) => {
  res.json({ message: 'habits' })
})

router.get('/:id', (req, res) => {
  res.json({ message: 'got one habbit' })
})

router.post('/', validateBody(createHabitSchema), (req, res) => {
  res.json({ message: 'created one habbit' }).status(201)
})

router.delete('/:id', (req, res) => {
  res.json({ message: 'deleted one habbit' })
})

router.post(
  '/:id/complete',
  validateParams(completeParamsSchema),
  validateBody(createHabitSchema),
  (req, res) => {
    res.json({ message: 'completed one habbit' }).status(201)
  }
)

export default router
