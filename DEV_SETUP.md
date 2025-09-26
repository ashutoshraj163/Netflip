Local dev setup (frontend + backend)

1) Frontend

- Copy `.env` variables into project root (recommended):

REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
REACT_APP_UPLOAD_PRESET=your_unsigned_preset  # optional if using unsigned uploads
REACT_APP_API_BASE_URL=http://localhost:5000/api

- Install frontend deps and run dev server:

npm install
npm run dev

2) Backend (signed uploads + sample API)

cd server
cp .env.example .env    # fill with your MongoDB Atlas connection string and other credentials (Cloudinary, Firebase)
npm install
npm run dev

The frontend `VideoUpload` component will use `REACT_APP_API_BASE_URL` to request a signature from `/upload/sign`. If you don't provide `REACT_APP_API_BASE_URL`, the upload component will fall back to unsigned uploads using `REACT_APP_UPLOAD_PRESET`.

Security note: do not commit your Cloudinary API secret. Use server-side signing for production uploads (this server shows an example endpoint for signing).