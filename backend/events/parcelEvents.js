const EventEmitter = require('events');

// Custom EventEmitter for asynchronous parcel lifecycle events
class ParcelEventEmitter extends EventEmitter {}

const parcelEvents = new ParcelEventEmitter();

module.exports = parcelEvents;
