import { firebaseConfig, emulator } from './firebase-config.js';
export const configured = Boolean(firebaseConfig?.projectId && firebaseConfig?.apiKey && firebaseConfig?.appId && firebaseConfig?.authDomain);
let api, auth, db;
const version='12.7.0';
export async function initialize(onUser){
 if(!configured)return;
 const root='https://www.gstatic.com/firebasejs/'+version;
 const [appSDK,authSDK,fireSDK]=await Promise.all([import(root+'/firebase-app.js'),import(root+'/firebase-auth.js'),import(root+'/firebase-firestore.js')]);
 const app=appSDK.initializeApp(firebaseConfig); auth=authSDK.getAuth(app); db=fireSDK.getFirestore(app); api={...authSDK,...fireSDK};
 if(emulator){api.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:false});api.connectFirestoreEmulator(db,'127.0.0.1',8080);}
 await api.setPersistence(auth,api.browserLocalPersistence);
 return api.onAuthStateChanged(auth,onUser);
}
export async function signIn(email,password){return api.signInWithEmailAndPassword(auth,email,password)}
export async function register(email,password){const result=await api.createUserWithEmailAndPassword(auth,email,password);try{await api.sendEmailVerification(result.user)}catch(err){console.warn('Verification email not sent',err.code)}return result}
export async function reset(email){return api.sendPasswordResetEmail(auth,email)}
export async function google(){return api.signInWithPopup(auth,new api.GoogleAuthProvider())}
export async function logout(){return api.signOut(auth)}
export async function verified(){const user=auth?.currentUser;if(!user)return null;await api.reload(user);await api.getIdToken(user,true);return user}
export async function resend(){return api.sendEmailVerification(auth.currentUser)}
export async function loadProgress(uid){const docs=await api.getDocs(api.collection(db,'users',uid,'progress'));return new Set(docs.docs.filter(d=>d.data().done===true).map(d=>d.id))}
export async function setDone(uid,id,done){const ref=api.doc(db,'users',uid,'progress',id);if(done){await api.setDoc(ref,{done:true,updatedAt:api.serverTimestamp()});}else{await api.deleteDoc(ref)}}

export async function setDisplayName(uid,name){
 const user=auth?.currentUser;
 if(!user||user.uid!==uid)throw new Error('Account changed. Sign in again.');
 const value=String(name).trim();
 if(!value||value.length>80||/[\u0000-\u001f\u007f]/.test(value))throw new Error('Invalid name');
 await api.updateProfile(user,{displayName:value});
 return user;
}
