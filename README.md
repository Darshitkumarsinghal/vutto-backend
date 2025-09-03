# Mini Vutto – Backend

Tech: Node.js (Express) + MongoDB (Mongoose) + JWT Auth

## Run locally
1. Copy `.env.example` to `.env` and set values (MongoDB must be running).
2. `npm install`
3. `npm run dev`
4. Server runs at `http://localhost:5000`

## Endpoints
- `POST /auth/register`
- `POST /auth/login`
- `GET /bikes?q=<search>`
- `POST /bikes` (auth)
- `GET /bikes/:id`
- `PUT /bikes/:id` (auth, owner only)
- `DELETE /bikes/:id` (auth, owner only)