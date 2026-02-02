const {exec} = require('child_process');
const path= require('path');


exports.restoreDatabase= (folderName)=>{
const backupPath = path.join(__dirname,'..','backups',folderName,'storeDB');
 const dbURI = process.env.MONGODB_URI;
 const command = `mongorestore --uri="${dbURI}" --drop --gzip "${backupPath}"`;
 exec(command,(error,stdout,stderr)=>{
    if(error){
        console.log('restore error|',error);
        
    }
    else{
        console.log('restore completed');
        
    }
 })
}