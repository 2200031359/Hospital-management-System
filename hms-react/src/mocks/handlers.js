import { http, HttpResponse } from 'msw'

const patients = [
  { id: 1, name:'Jane Doe', gender:'Female', age:31, createdAt: Date.now() }
]

export const handlers = [
  http.get('/patients', () => HttpResponse.json(patients)),
  http.post('/patients', async ({ request }) => {
    const data = await request.json()
    patients.push({ id: patients.length+1, ...data })
    return HttpResponse.json({ ok:true })
  }),
]
