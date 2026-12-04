import {firebaseConfig} from './firebase-config.js';
let auth,fire,api,user;const status=t=>{let e=document.getElementById('cloudStatus');if(e)e.textContent=t};
async function setup(){if(auth)return;if(!firebaseConfig.apiKey)throw Error('請先設定 firebase-config.js');let [a,b,c]=await Promise.all(['app','auth','firestore'].map(x=>import('https://www.gstatic.com/firebasejs/11.10.0/firebase-'+x+'.js')));let app=a.initializeApp(firebaseConfig);auth=b.getAuth(app);fire=c.getFirestore(app);api={...b,...c};await auth.authStateReady();user=auth.currentUser;api.onAuthStateChanged(auth,u=>{user=u;status(u?u.email:'未登入')})}
async function run(fn){try{await setup();await fn()}catch(e){alert(e.message)}}
window.cloudLogin=()=>run(async()=>{await api.signInWithPopup(auth,new api.GoogleAuthProvider());user=auth.currentUser;status(user.email)});
window.cloudLogout=()=>run(async()=>{await api.signOut(auth);status('已登出')});
window.cloudPush=()=>run(async()=>{if(!user)throw Error('請先登入');if(!confirm('以此裝置資料覆蓋雲端備份？'))return;persistPro();let payload=JSON.stringify(db);if(new Blob([payload]).size>850000)throw Error('資料超過單份雲端備份容量，請下載 JSON 或減少照片');await api.setDoc(api.doc(fire,'users',user.uid),{payload,updated:api.serverTimestamp()});status('雲端備份完成')});
window.cloudPull=()=>run(async()=>{if(!user)throw Error('請先登入');let snap=await api.getDoc(api.doc(fire,'users',user.uid));if(!snap.exists())throw Error('沒有雲端備份');if(!confirm('以雲端資料覆蓋本機全部旅行？'))return;let d=JSON.parse(snap.data().payload);localStorage.setItem('trip-pro-all',JSON.stringify(d));location.reload()});
