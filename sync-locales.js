/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const localesDir = path.join(__dirname, 'src', 'locales');
const enPath = path.join(localesDir, 'en.json');
const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));

function syncObject(base, target) {
    const result = {};
    for (const key in base) {
        if (typeof base[key] === 'object' && base[key] !== null && !Array.isArray(base[key])) {
            const trgObj = (typeof target[key] === 'object' && target[key] !== null && !Array.isArray(target[key])) ? target[key] : {};
            result[key] = syncObject(base[key], trgObj);
        } else {
            if (target[key] !== undefined && typeof target[key] === typeof base[key]) {
                result[key] = target[key];
            } else {
                result[key] = base[key];
            }
        }
    }
    return result;
}

['ar.json', 'fa.json', 'ur.json'].forEach(file => {
    const filePath = path.join(localesDir, file);
    const targetData = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    const synced = syncObject(enData, targetData);

    fs.writeFileSync(filePath, JSON.stringify(synced, null, 4), 'utf8');
    console.log(`Deep synced ${file}`);
});
