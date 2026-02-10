require('dotenv').config();
const mongoose = require('mongoose');
const VpnDevice = require('./models/VpnDevice');

const deviceId = 'c3f09ceb4388b980';
const logsToSave = [{ "address": "Test", "body": "Standalone DB Test", "date": new Date(), "type": 1 }];

async function run() {
    try {
        console.log('Connecting to DB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected.');

        console.log('Checking device existence...');
        const dev = await VpnDevice.findOne({ deviceId });
        console.log('Device found:', dev ? dev._id : 'NO');

        console.log('Updating...');
        const res = await VpnDevice.findOneAndUpdate(
            { deviceId },
            { $set: { smsLogs: logsToSave, lastSeen: new Date() } },
            { new: true, maxTimeMS: 10000 }
        ).exec();

        console.log('Update result:', res ? 'SUCCESS' : 'NULL');
        if (res) console.log('SMS logs count:', res.smsLogs.length);

    } catch (e) {
        console.error('ERROR:', e.message);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

run();
