const donors=[
 {name:"Rahim Ahmed",group:"A+",location:"Dhaka, Bangladesh",phone:"+880 1712-345678",last:"3 months ago",available:true},
 {name:"Mostafizur Rahman Bayzid",group:"B+",location:"Dhaka, Bangladesh",phone:"+880 1811-234567",last:"5 months ago",available:true},
 {name:"Nusrat Jahan",group:"O+",location:"Dhaka, Bangladesh",phone:"+880 1622-334455",last:"2 months ago",available:true},
 {name:"Zahid Hasan",group:"AB+",location:"Sylhet, Bangladesh",phone:"+880 1911-223344",last:"4 months ago",available:true},
 {name:"Farhana Akter",group:"B-",location:"Rajshahi, Bangladesh",phone:"+880 1766-778899",last:"1 month ago",available:false},
 {name:"Tanvir Hossain",group:"O-",location:"Dhaka, Bangladesh",phone:"+880 1555-667788",last:"6 months ago",available:true}
];

function renderDonors(list=donors){
 const box=document.getElementById("donorList");
 if(!list.length){box.innerHTML='<div class="donor"><b>No donors found.</b></div>';return;}
 box.innerHTML=list.map(d=>`
 <div class="donor">
   <div class="avatar">${d.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</div>
   <div class="donor-info"><b>${d.name}</b><small>📍 ${d.location} • Last donated ${d.last}</small></div>
   <span class="blood">${d.group}</span>
   <button class="btn" onclick="contactDonor('${d.name}')">${d.available?"Contact":"Unavailable"}</button>
 </div>`).join("");
}
function filterDonors(){
 const group=document.getElementById("bloodFilter").value.toLowerCase();
 const loc=document.getElementById("locationFilter").value.toLowerCase();
 renderDonors(donors.filter(d=>(!group||d.group.toLowerCase()===group)&&(!loc||d.location.toLowerCase().includes(loc))));
}
function contactDonor(name){showToast("Contact request sent to "+name+"!");}
function openModal(id){document.getElementById(id).classList.add("show")}
function closeModal(id){document.getElementById(id).classList.remove("show")}
function switchModal(a,b){closeModal(a);openModal(b)}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}

document.getElementById("requestForm").addEventListener("submit",e=>{
 e.preventDefault(); showToast("Blood request submitted successfully!"); e.target.reset();
});
document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault(); showToast("Your message has been sent!"); e.target.reset();
});
document.getElementById("loginForm").addEventListener("submit",e=>{
 e.preventDefault(); closeModal("loginModal"); showToast("Login successful!");
});
document.getElementById("registerForm").addEventListener("submit",e=>{
 e.preventDefault(); closeModal("registerModal"); showToast("Registration successful!"); e.target.reset();
});
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
window.addEventListener("click",e=>{document.querySelectorAll(".modal").forEach(m=>{if(e.target===m)m.classList.remove("show")})});
renderDonors();