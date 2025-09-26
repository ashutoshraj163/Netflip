Development server for NetFlip (signed Cloudinary uploads + simple movies API)

Usage

1. Copy `.env.example` to `.env` and fill in your MongoDB Atlas connection string and other credentials (Cloudinary, Firebase).
2. Install dependencies: `npm install` inside `server/`.
3. Start server: `npm run dev` (requires nodemon) or `npm start`.

Endpoints

GET /api/movies - returns sample movies
GET /api/movies/featured - returns the featured movie
GET /api/movies/:id - movie details
GET /api/upload/sign - returns signature and timestamp for signed Cloudinary uploads (safe on server)
