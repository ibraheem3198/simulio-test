// start/routes.ts
import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

import AuthController from '#controllers/auth_controller'
import SimulationsController from '#controllers/simulations_controller'

router.get('/', async () => ({ hello: 'world' }))

// Auth
router.post('/auth/register', [AuthController, 'register'])
router.post('/auth/login', [AuthController, 'login'])
router.get('/me', [AuthController, 'me']).use(middleware.auth())

// Simulations (protégées)
router
  .group(() => {
    router.get('/simulations', [SimulationsController, 'index'])
    router.post('/simulations', [SimulationsController, 'store'])
    router.delete('/simulations/:id', [SimulationsController, 'destroy'])
  })
  .use(middleware.auth())
