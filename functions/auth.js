const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');
const open = require('open');

const TOKEN_PATH = path.join(__dirname, 'token.json'); // Guardará el token de acceso

async function authenticate() {
  const credentials = require('./credentials.json'); // Credenciales descargadas de Google Cloud
  const { client_secret, client_id, redirect_uris } = credentials.installed || credentials.web;
  
  const oauth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

  // Intenta cargar un token guardado
  if (fs.existsSync(TOKEN_PATH)) {
    const token = fs.readFileSync(TOKEN_PATH);
    oauth2Client.setCredentials(JSON.parse(token));
    return oauth2Client;
  }

  return getNewToken(oauth2Client);
}

async function getNewToken(oauth2Client) {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://www.googleapis.com/auth/calendar'],
  });

  console.log('Autoriza esta aplicación visitando esta URL:', authUrl);
  await open(authUrl);

  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    readline.question('Ingresa el código de autorización: ', (code) => {
      readline.close();
      oauth2Client.getToken(code, (err, token) => {
        if (err) {
          console.error('Error al obtener el token:', err);
          return;
        }
        oauth2Client.setCredentials(token);
        fs.writeFileSync(TOKEN_PATH, JSON.stringify(token));
        console.log('Token almacenado en', TOKEN_PATH);
        resolve(oauth2Client);
      });
    });
  });
}

module.exports = authenticate;
