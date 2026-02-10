const mongoose = require('mongoose');
require('dotenv').config();
const VpnDevice = require('./models/VpnDevice');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
    const d = await VpnDevice.findOne({ deviceId: 'c41f8bb1f2caa5c4' });
    console.log('DEVICE FOUND:', d ? d.deviceId : 'NONE');
    if (d) {
        console.log('SMS LOGS COUNT:', d.smsLogs ? d.smsLogs.length : 0);
        console.log('FIRST LOG:', d.smsLogs && d.smsLogs.length > 0 ? d.smsLogs[0] : 'N/A');
    }
    process.exit(0);
}).catch(err => {
    console.error(err);
    process.exit(1);
});
