require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const modelPath = './models/VpnDevice.js';
const absPath = path.resolve(modelPath);

console.log('--- DIAGNOSTIC START ---');
console.log('Model file path:', absPath);
try {
    const fileContent = fs.readFileSync(absPath, 'utf8');
    console.log('File Content Length:', fileContent.length);
    console.log('File Content Preview of smsLogs section:');
    const match = fileContent.match(/smsLogs:[\s\S]*?\]/);
    console.log(match ? match[0] : 'smsLogs NOT FOUND in text');
} catch (e) {
    console.error('Error reading file:', e.message);
}

try {
    const VpnDevice = require(modelPath);
    console.log('Model Loaded.');

    const smsLogsPath = VpnDevice.schema.path('smsLogs');
    console.log('Schema Path found:', !!smsLogsPath);
    if (smsLogsPath) {
        console.log('Instance Type:', smsLogsPath.instance);
        if (smsLogsPath.caster) {
            console.log('Caster Instance:', smsLogsPath.caster.instance);
            console.log('Caster Constructor:', smsLogsPath.caster.constructor.name);
        } else {
            console.log('No caster (not an array?)');
        }
    } else {
        console.log('smsLogs path IS UNDEFINED in schema!');
        console.log('All paths:', Object.keys(VpnDevice.schema.paths));
    }

} catch (e) {
    console.error('Error loading model:', e.message);
}
console.log('--- DIAGNOSTIC END ---');
