const firebaseConfig = {
  apiKey: "AIzaSyDhlkZXBTMk9anrpuUxhfh4_1EMebaEwOs",
  authDomain: "earning-1b03d.firebaseapp.com",
  databaseURL: "https://earning-1b03d-default-rtdb.firebaseio.com",
  projectId: "earning-1b03d",
  storageBucket: "earning-1b03d.firebasestorage.app",
  messagingSenderId: "1001737829400",
  appId: "1:1001737829400:web:e9d510070ac111279b576d"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

let uid;

function signup(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

auth.createUserWithEmailAndPassword(email,password)

.then(user=>{

uid=user.user.uid

db.collection("users").doc(uid).set({

coins:0

})

loadDashboard()

})

}

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

auth.signInWithEmailAndPassword(email,password)

.then(user=>{

uid=user.user.uid

loadDashboard()

})

}

function loadDashboard(){

document.getElementById("auth").style.display="none"
document.getElementById("dashboard").style.display="block"

db.collection("users").doc(uid).get()

.then(doc=>{

document.getElementById("coins").innerText=doc.data().coins

})

}

function completeTask(){

db.collection("users").doc(uid).update({

coins:firebase.firestore.FieldValue.increment(10)

})

loadDashboard()

}

function withdraw(){

let method=document.getElementById("method").value
let amount=document.getElementById("amount").value

db.collection("withdrawals").add({

user:uid,
method:method,
amount:amount,
status:"pending"

})

alert("Withdrawal Request Sent")

}

function logout(){

auth.signOut()
location.reload()

}