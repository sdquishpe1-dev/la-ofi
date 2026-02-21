const { google } = require('googleapis');
const readline = require('readline');
const fs = require('fs');

// Cargar las credenciales del Cliente OAuth 2.0
const credentials = require('./credentials.json');
const { client_secret, client_id, redirect_uris } = credentials.web;

const oauth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

const SCOPES = ['https://www.googleapis.com/auth/calendar'];

async function getAccessToken() {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
  });

  console.log('Autoriza esta aplicación visitando esta URL:', authUrl);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question('Ingresa el código de autorización: ', async (code) => {
    rl.close();
    const { tokens } = await oauth2Client.getToken(code);
    console.log('TOKEN OBTENIDO:', tokens);

    // Guardar en un archivo para referencia
    fs.writeFileSync('token.json', JSON.stringify(tokens));
  });
}

getAccessToken();
