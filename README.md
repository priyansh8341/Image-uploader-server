# Image Uploader Server

A small Express service that accepts a PNG image and uploads it to OneDrive through Microsoft Graph. The service generates a timestamped filename and uses `AppUploads` as the default destination folder.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and configure a valid OneDrive access token with write access. Keep `.env` local.
3. Start the service with `npm start`.

Send a raw PNG body to `POST /upload` using `Content-Type: image/png`. The request limit is 10 MB. The service listens on port 3000. Use it only in a trusted development environment because the upload endpoint has no client authentication.
