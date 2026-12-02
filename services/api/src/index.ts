import Fastify from 'fastify';
import cors from '@fastify/cors';
import { Pool } from 'pg';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const app=Fastify({logger:true});
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.NODE_ENV==='production'?{rejectUnauthorized:true}:undefined});
if(!getApps().length) initializeApp({credential:applicationDefault()});
await app.register(cors,{origin:false});
app.get('/health',async()=>({service:'duma-store-api',status:'ok',mode:'foundation'}));
app.get('/v1/me',async(request,reply)=>{
 const header=request.headers.authorization;
 if(!header?.startsWith('Bearer ')) return reply.code(401).send({error:'Authentication required'});
 try{
  const decoded=await getAuth().verifyIdToken(header.slice(7));
  const result=await pool.query('SELECT id,email,display_name FROM app_users WHERE firebase_uid=$1',[decoded.uid]);
  return {firebaseUid:decoded.uid,profile:result.rows[0]??null};
 }catch{return reply.code(401).send({error:'Invalid or expired token'});}
});
app.post('/v1/seller-applications',async(request,reply)=>{
 const header=request.headers.authorization;
 if(!header?.startsWith('Bearer ')) return reply.code(401).send({error:'Authentication required'});
 try{
  const decoded=await getAuth().verifyIdToken(header.slice(7));
  const body=request.body as {businessName?:string;contactPhone?:string;registrationNumber?:string};
  if(!body.businessName?.trim()||!body.contactPhone?.trim()) return reply.code(400).send({error:'Business name and contact phone are required'});
  const client=await pool.connect();
  try{
   await client.query('BEGIN');
   const user=await client.query('INSERT INTO app_users(firebase_uid,email) VALUES($1,$2) ON CONFLICT(firebase_uid) DO UPDATE SET email=EXCLUDED.email RETURNING id',[decoded.uid,decoded.email??null]);
   const result=await client.query('INSERT INTO seller_applications(user_id,business_name,contact_phone,registration_number) VALUES($1,$2,$3,$4) RETURNING id,status,created_at',[user.rows[0].id,body.businessName.trim(),body.contactPhone.trim(),body.registrationNumber??null]);
   await client.query('COMMIT');
   return reply.code(201).send(result.rows[0]);
  }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
 }catch(error){request.log.error(error);return reply.code(401).send({error:'Unable to verify account or submit application'});}
});
const port=Number(process.env.PORT??4000);
await app.listen({port,host:'0.0.0.0'});
