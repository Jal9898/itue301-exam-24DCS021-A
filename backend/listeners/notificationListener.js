const parcelEvents = require('../events/parcelEvents');

let isRegistered = false;

/**
 * Registers background notification listeners once on server startup.
 * Simulates an asynchronous 2-second SMS notification without blocking HTTP responses.
 */
const registerNotificationListeners = () => {
  if (isRegistered) {
    return;
  }
  isRegistered = true;

  parcelEvents.on('parcel-booked', ({ trackingId, destinationCity, email }) => {
    // Run asynchronously on next tick so the HTTP response is never delayed
    setImmediate(() => {
      try {
        console.log(
          `[NOTIFY] start | ${new Date().toISOString()} | Sending SMS/Email for ${trackingId} -> ${destinationCity} (${email})`
        );

        setTimeout(() => {
          try {
            console.log(
              `[NOTIFY] done  | ${new Date().toISOString()} | Notification sent for ${trackingId} to ${email}`
            );
          } catch (innerError) {
            console.error('[NOTIFY] error inside timeout:', innerError.message);
          }
        }, 2000);
      } catch (error) {
        console.error('[NOTIFY] listener error:', error.message);
      }
    });
  });
};

module.exports = registerNotificationListeners;
