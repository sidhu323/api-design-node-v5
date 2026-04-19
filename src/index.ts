import app from './server.js'
import { env } from '../env.js'

app.listen(env.PORT, () => {
  console.error(`server running on port:${env.PORT}`)
})
