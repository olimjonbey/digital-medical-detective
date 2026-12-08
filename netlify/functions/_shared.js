import admin from "firebase-admin";
let initialized=false;
export function getAdmin(){if(!initialized){const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;if(!raw)throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON muhit o‘zgaruvchisi kiritilmagan.");const service=JSON.parse(raw);admin.initializeApp({credential:admin.credential.cert(service),databaseURL:process.env.FIREBASE_DATABASE_URL});initialized=true;}return admin;}
export async function authUser(event){const a=getAdmin();const h=event.headers.authorization||event.headers.Authorization||"";if(!h.startsWith("Bearer "))throw new Error("Autentifikatsiya talab qilinadi.");return await a.auth().verifyIdToken(h.slice(7));}
export function response(statusCode,body){return {statusCode,headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"},body:JSON.stringify(body)};}
export function parse(event){return JSON.parse(event.body||"{}");}
export function adminOnly(user){if(!process.env.ADMIN_UID||user.uid!==process.env.ADMIN_UID)throw new Error("Admin vakolati yo‘q.");}
