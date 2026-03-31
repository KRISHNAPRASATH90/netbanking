
const usbDetect = require('usb-detection');

// Start monitoring
usbDetect.startMonitoring();

// In-memory list of connected USB devices
let connectedDevices = [];

// Handle device addition
const usbget=usbDetect.on('add', (device) => {
  console.log('USB device added:', device);

  const id = `${device.vendorId}_${device.productId}_${device.deviceAddress}`;

  // Check if already tracked
  const alreadyExists = connectedDevices.some(d => d.id === id);
  if (!alreadyExists) {
    connectedDevices.push({
      id,
      vendorId: `0x${device.vendorId.toString(16).padStart(4, '0')}`,
      productId: `0x${device.productId.toString(16).padStart(4, '0')}`,
      manufacturer: device.manufacturer || 'Unknown',
      serialNumber: device.serialNumber || 'N/A',
      deviceName: device.deviceName || 'Unknown',
    });
  }
  return device
});

// Handle device removal
usbDetect.on('remove', (device) => {
  const id = `${device.vendorId}_${device.productId}_${device.deviceAddress}`;
  connectedDevices = connectedDevices.filter(d => d.id !== id);
  console.log('USB device removed:', id);
});

// Export function for Express
const getConnectedDevices = () => {
  return connectedDevices;
};

module.exports = { getConnectedDevices };
