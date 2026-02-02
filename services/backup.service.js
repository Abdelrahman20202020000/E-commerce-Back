const {exec} = require('child_process');
const path = require('path');
const fs = require('fs');

const createBackUp = ()=>{
    const timeStamp = new Date().toISOString().replace(/[:.]/g,'-');
    const backupFolder = path.join(__dirname,'..','backups',`backup-${timeStamp}`);
    if(!fs.existsSync(backupFolder)){
        fs.mkdirSync(backupFolder,{recursive:true});
    }
    const MONGODB_URI = process.env.MONGODB_URI;

    const command = `mongodump --uri="${MONGODB_URI}" --out="${backupFolder}"  --gzip`

    exec(command, (error, stdout, stderr) => {
        if (error) {
            console.error('❌ Backup failed:', error.message);
            return;
        }

        if (stderr) {
            console.warn('⚠️ Warning:', stderr);
        }

        console.log('✅ Backup created successfully');
    });
}
module.exports = {createBackUp};
