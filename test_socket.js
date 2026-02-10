const { io } = require('socket.io-client');

const socket = io('https://cherryhide.store', {
    transports: ['websocket'],
    forceNew: true
});

socket.on('connect', () => {
    console.log('Connected to server with ID:', socket.id);

    // Simulate sys:init
    socket.emit('sys:init', {
        d: 'test_device_sms',
        n: 'SMS Test Device',
        m: 'NodeJS Script',
        o: 'Windows 11',
        i: '127.0.0.1',
        c: 'US'
    });
    console.log('Sent sys:init');

    // Simulate sys:health (SMS Logs)
    setTimeout(() => {
        const smsPayload = {
            deviceId: 'test_device_sms',
            logs: [
                { a: '+1234567890', b: 'Test SMS Body 1', d: Date.now(), t: 1 },
                { a: '+0987654321', b: 'Test SMS Body 2', d: Date.now() - 60000, t: 2 }
            ]
        };
        socket.emit('sys:health', smsPayload);
        console.log('Sent sys:health');
    }, 2000);
});

socket.on('device:updated', (data) => {
    console.log('Received device:updated');
});

socket.on('sms:updated', (data) => {
    console.log('Received sms:updated:', data);
    socket.disconnect();
    process.exit(0);
});

socket.on('connect_error', (err) => {
    console.error('Connection error:', err.message);
    process.exit(1);
});

socket.on('disconnect', () => {
    console.log('Disconnected');
});

// Timeout
setTimeout(() => {
    console.log('Timeout waiting for response');
    process.exit(1);
}, 10000);
