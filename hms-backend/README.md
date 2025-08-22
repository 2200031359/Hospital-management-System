# HMS Backend (Node + Express + MongoDB)

## Setup
```bash
cp .env.example .env
# edit MONGO_URI if needed
npm install
npm run seed   # optional demo data
npm run dev    # starts http://localhost:4000
```
Routes:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/patients` (auth)
- `POST /api/patients` (auth)
- `GET /api/doctors` (auth)
- `POST /api/doctors` (admin only)
- `GET /api/appointments` (auth)
- `POST /api/appointments` (auth)
