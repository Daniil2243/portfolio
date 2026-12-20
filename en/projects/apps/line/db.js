// Each profile has its own encrypted IndexedDB record. Guest samples stay separate.
const db = await new Promise((resolve,reject)=>{
 const req=indexedDB.open('orbit-client-db-en',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('profiles');
 req.onsuccess=()=>resolve(req.result);
 req.onerror=()=>reject(req.error);
});
function query(mode,callback){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('profiles',mode);
  const req=callback(tx.objectStore('profiles'));
  tx.oncomplete=()=>resolve(req.result);
  tx.onabort=()=>reject(tx.error);
 });
}
const read=id=>query('readonly',store=>store.get(id));
const bytes=s=>new TextEncoder().encode(s);
const random=n=>crypto.getRandomValues(new Uint8Array(n));
async function encrypt(key,salt,rows){
 const iv=random(12);
 const payload=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes(JSON.stringify(rows)));
 return {salt,iv,payload};
}
export async function profile(name,password,create=false){
 const id=name?'profile/'+name:'demo';
 const data=await read(id);
 if(!name)return {rows:data,save:rows=>query('readwrite',s=>s.put(rows,id))};
 if(create&&data)throw Error('Username already taken');
 if(!create&&!data)throw Error('Check your username and password');
 const salt=data?.salt??random(16);
 const material=await crypto.subtle.importKey('raw',bytes(password),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 const save=async rows=>{
   const record=await encrypt(key,salt,rows);
   await query('readwrite',s=>s.put(record,id));
 };
 if(create){
   const record=await encrypt(key,salt,[]);
   await query('readwrite',s=>s.add(record,id));
   return {rows:[],save};
 }
 const decrypted=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.iv},key,data.payload);
 return {rows:JSON.parse(new TextDecoder().decode(decrypted)),save};
}
