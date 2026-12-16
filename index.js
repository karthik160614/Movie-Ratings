const nameInput=document.getElementById('name')
const password=document.getElementById('password')
const show=document.getElementById('show')
const disp=document.getElementById('disp')
show.onclick=()=>{
const hidden=password.type==='password'
password.type=hidden?'text':'password'
show.textContent=hidden?'Hide':'Show'
}
document.getElementById('form').onsubmit=e=>{
e.preventDefault()
const user=nameInput.value.trim()
if(!user){disp.textContent='Enter your name.';return}
if(password.value!=='karthik16'){disp.textContent='Wrong password. Try again.';password.select();return}
try{localStorage.setItem('er-user',user)}catch{}
location.href='../index.html'
}
