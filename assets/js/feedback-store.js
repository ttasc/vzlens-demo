/* Demo-only local persistence: image blobs are stored in IndexedDB, not a remote server. */
window.VZFeedbackStore = (()=>{
 function open(){return new Promise((resolve,reject)=>{if(!window.indexedDB)return reject(Error('IndexedDB không khả dụng'));const req=indexedDB.open('vzlens-feedback-v6',1);req.onupgradeneeded=()=>req.result.createObjectStore('data');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
 async function action(mode,fn){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction('data',mode),store=tx.objectStore('data'),r=fn(store);tx.oncomplete=()=>{db.close();resolve(r.result)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error)};});}
 return {get:()=>action('readonly',s=>s.get('cards')),save:cards=>action('readwrite',s=>s.put(cards,'cards')),reset:()=>action('readwrite',s=>s.delete('cards'))};
})();
