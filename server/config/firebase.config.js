 const Firebase = require('firebase-admin')
const serviceAccount=require('../drive-310e1-firebase-adminsdk-fbsvc-e43d322b24.json')

 const firebase=Firebase.initializeApp({
    credential:Firebase.credential.cert(serviceAccount)
    
 })