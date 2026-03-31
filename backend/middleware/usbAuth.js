const usb = require('usb');

// In-memory list of connected USB devices
let connectedDevices = [];

// Helper function to format device info
function formatDevice(device) {
  const { idVendor, idProduct } = device.deviceDescriptor;

  const id = `${idVendor}_${idProduct}_${device.busNumber}_${device.deviceAddress}`;

  return {
    id,
    vendorId: `0x${idVendor.toString(16).padStart(4, '0')}`,
    productId: `0x${idProduct.toString(16).padStart(4, '0')}`,
    manufacturer: device.deviceDescriptor.iManufacturer || 'Unknown',
    serialNumber: device.deviceDescriptor.iSerialNumber || 'N/A',
    deviceName: device.deviceDescriptor.iProduct || 'Unknown',
  };
}

// Initialize existing devices
function initializeDevices() {
  const devices = usb.getDeviceList();

  devices.forEach(device => {
    const formatted = formatDevice(device);

    const exists = connectedDevices.some(d => d.id === formatted.id);
    if (!exists) {
      connectedDevices.push(formatted);
    }
  });
}

initializeDevices();

// Listen for device attach
usb.usb.on('attach', (device) => {
  console.log('USB device attached');

  const formatted = formatDevice(device);

  const exists = connectedDevices.some(d => d.id === formatted.id);
  if (!exists) {
    connectedDevices.push(formatted);
  }
});

// Listen for device detach
usb.usb.on('detach', (device) => {
  const { idVendor, idProduct } = device.deviceDescriptor;
  const id = `${idVendor}_${idProduct}_${device.busNumber}_${device.deviceAddress}`;

  connectedDevices = connectedDevices.filter(d => d.id !== id);

  console.log('USB device detached:', id);
});

// Export function for Express
const getConnectedDevices = () => {
  return connectedDevices;
};

module.exports = { getConnectedDevices };
