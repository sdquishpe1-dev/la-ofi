const { google } = require('googleapis');
const path = require('path');
const functions = require('firebase-functions');
const { fromZonedTime } = require('date-fns-tz');

// Ruta al archivo JSON de la cuenta de servicio
const keyPath = path.join(__dirname, 'keys', 'laofi-f175b-63ece660b73e.json');
const keys = require(keyPath);

// Autenticación con la cuenta de servicio
async function authenticateWithGoogle() {
  const auth = new google.auth.GoogleAuth({
    credentials: keys,
    scopes: ['https://www.googleapis.com/auth/calendar'],
  });

  const authClient = await auth.getClient();
  google.options({ auth: authClient });

  return google.calendar('v3');
}

// Función HTTP de Firebase
exports.createEventInCalendar = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.status(204).send('');
  }

  try {
    // Extraer datos del cuerpo de la solicitud
    const { fechaInicio, fechaFinal, horaInicio, horaFinal, userName, calendarId, attendees } = req.body;

    if (!fechaInicio || !fechaFinal || !horaInicio || !horaFinal || !userName || !calendarId) {
      return res.status(400).send({ success: false, message: 'Faltan datos requeridos en la solicitud.' });
    }

    const startDate = new Date(fechaInicio.split('/').reverse().join('-') + "T" + horaInicio + ":00");
    const endDate = new Date(fechaInicio.split('/').reverse().join('-') + "T" + horaFinal + ":00");

    const start = new Date(fechaInicio.split('/').reverse().join('-'));
    const end = new Date(fechaFinal.split('/').reverse().join('-'));
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Diferencia en días

    const timeZone = 'America/Guayaquil';
    const startInZone = fromZonedTime(startDate, timeZone);
    const endInZone = fromZonedTime(endDate, timeZone);

    const calendar = await authenticateWithGoogle();

    const createEvent = async (currentStartDate, currentEndDate) => {
      const event = {
        summary: `Reserva para ${userName}`,
        start: {
          dateTime: currentStartDate.toISOString(),
          timeZone: 'America/Guayaquil',
        },
        end: {
          dateTime: currentEndDate.toISOString(),
          timeZone: 'America/Guayaquil',
        }, attendees:    
        {
          'email': attendees,
        },
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'popup', minutes: 10 },
            { method: 'popup', minutes: 60 },
          ],
        },
      };

      const response = await calendar.events.insert({
        calendarId: calendarId,
        resource: event,
      });
      console.log("Evento creado con éxito:", response.data);
    };

    for (let i = 0; i <= diffDays; i++) {
      const currentStartDate = new Date(startInZone);
      currentStartDate.setDate(startInZone.getDate() + i);

      const currentEndDate = new Date(endInZone);
      currentEndDate.setDate(endInZone.getDate() + i);

      await createEvent(currentStartDate, currentEndDate);
    }

    return res.status(200).send({ success: true, message: 'Eventos creados con éxito.' });
  } catch (error) {
    console.error('Error al crear el evento:', error);
    return res.status(500).send({ success: false, message: 'No se pudo crear el evento en el calendario de Google.' });
  }
});
