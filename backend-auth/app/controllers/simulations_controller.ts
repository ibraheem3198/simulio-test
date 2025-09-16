// app/controllers/simulations_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import Simulation from '#models/simulation'
import User from '#models/user'

export default class SimulationsController {
  // GET /simulations
  async index({ auth }: HttpContext) {
    await auth.authenticate()
    const user = auth.user as unknown as User
    const list = await Simulation.query().where('userId', user.id).orderBy('id', 'desc')
    return list.map((s) => ({
      id: s.id,
      payload: s.payload,
      createdAt: s.createdAt,
    }))
  }

  // POST /simulations { payload: {...} }
  async store({ auth, request, response }: HttpContext) {
    await auth.authenticate()
    const user = auth.user as unknown as User
    const payload = request.input('payload')

    if (!payload) {
      return response.badRequest({ error: 'payload requis' })
    }

    const sim = await Simulation.create({ userId: user.id, payload })
    return { id: sim.id, payload: sim.payload, createdAt: sim.createdAt }
  }

  // DELETE /simulations/:id
  async destroy({ auth, params, response }: HttpContext) {
    await auth.authenticate()
    const user = auth.user as unknown as User
    const id = Number(params.id)
    const sim = await Simulation.query().where('id', id).andWhere('userId', user.id).first()

    if (!sim) {
      return response.notFound({ error: 'Simulation introuvable' })
    }
    await sim.delete()
    return { ok: true }
  }
}
