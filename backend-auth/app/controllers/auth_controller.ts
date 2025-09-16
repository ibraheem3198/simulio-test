// app/controllers/auth_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'

export default class AuthController {
  // POST /auth/register { email, password }
  async register({ request, auth, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    if (!email || !password) {
      return response.badRequest({ error: 'email & password requis' })
    }

    const exists = await User.findBy('email', email)
    if (exists) {
      return response.badRequest({ error: 'Email déjà utilisé' })
    }

    const user = await User.create({ email, password })
    const token = await auth.use('api').createToken(user)

    return {
      user: { id: user.id, email: user.email },
      token, // { type: 'bearer', value: 'xxxxx', ... }
    }
  }

  // POST /auth/login { email, password }
  async login({ request, auth, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    if (!email || !password) {
      return response.badRequest({ error: 'email & password requis' })
    }

    // Vérif manuelle compatible v6
    const user = await User.findBy('email', email)
    if (!user) {
      return response.unauthorized({ error: 'Identifiants invalides' })
    }
    const ok = await hash.verify(user.password, password)
    if (!ok) {
      return response.unauthorized({ error: 'Identifiants invalides' })
    }

    const token = await auth.use('api').createToken(user)
    return { token }
  }

  // GET /me (Bearer token requis)
  async me({ auth }: HttpContext) {
    await auth.authenticate()
    const user = auth.user as unknown as User // cast pour TS
    return { id: user.id, email: user.email }
  }
}
