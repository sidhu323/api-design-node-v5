import express from 'express'

import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import habitRoutes from './routes/habitRoutes.js'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import { isTest } from '../env.js'

const app = express()

app.use(helmet())

app.use(cors())

app.use(express.json()) //ensure inside ur handler u will get the json instead of raw inary stream

app.use(express.urlencoded({ extended: true }))

app.use(
  morgan('dev', {
    skip: () => isTest(),
  })
)

app.get('/health', (req, res) => {
  res.send('<button>hello</button>')
  // res.status(200).json({ message: 'hello' });
})

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/habits', habitRoutes)

export default app
