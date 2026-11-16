require('dotenv').config();
// scripts/check-cloudinary.js
// Server‑side verification of Cloudinary credentials.
// No secrets are printed; only a success/failure message is logged.
const cloudinary = require('cloudinary').v2;

// Load environment variables (already loaded by dotenv).
const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  console.error('Cloudinary credentials are missing in environment variables.');
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
});

// Perform a lightweight request – ping the API.
cloudinary.api.ping((error, result) => {
  if (error) {
    console.error('Cloudinary authentication failed.');
    process.exit(1);
  } else {
    console.log('Cloudinary authentication succeeded.');
    process.exit(0);
  }
});


