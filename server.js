const express = require('express');
//const multer = require('multer');
const fs = require('fs');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
//const upload = multer({ dest: 'uploads/' });

app.use(express.raw({ type: 'image/png', limit: '10mb' }));

app.post('/upload', async (req, res) => {
    const accessToken = process.env.ONEDRIVE_ACCESS_TOKEN;
    const fileName = `${Date.now()}.png`;
    const folder = process.env.UPLOAD_FOLDER || 'AppUploads';

    try {
        await axios.put(
            `https://graph.microsoft.com/v1.0/me/drive/root:/${folder}/${fileName}:/content`,
            req.body,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'image/png'
                }
            }
        );
        res.status(200).send('Uploaded to OneDrive');
    } catch (err) {
        console.error(err.response?.data || err.message);
        res.status(500).send('Upload failed');
    }
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
