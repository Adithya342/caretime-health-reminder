const STORAGE_KEY = "caretime-data-v1";
const defaults = {medicines:[],appointments:[],habits:[
  {id:1,name:"Drink water",detail:"Stay hydrated during the day",icon:"💧",done:false},
  {id:2,name:"Take a short walk",detail:"Add gentle movement to your day",icon:"🚶",done:false},
  {id:3,name:"Get enough sleep",detail:"Follow a regular sleep routine",icon:"🌙",done:false}
],profile:{name:"",email:""}};
let data = loadData();
let currentType = "";
let alertHistory = {};
const $ = s => document.querySelector(s);
function loadData(){try{return {...defaults,...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}}catch(e){return structuredClone(defaults)}}
function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));renderAll()}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function todayISO(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function showPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===id));$("#page-title").textContent=({dashboard:"Dashboard",medicines:"Medicine reminders",appointments:"Appointments",habits:"Daily health",profile:"Profile"})[id];}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
function empty(text){return `<div class="empty">${text}</div>`}
function renderAll(){renderDashboard();renderMedicines();renderAppointments();renderHabits();$("#profile-name").value=data.profile.name||"";$("#profile-email").value=data.profile.email||"";$("#avatar").textContent=(data.profile.name||"U").charAt(0).toUpperCase();$("#profile-name").closest(".profile-panel").querySelector(".profile-avatar").textContent=(data.profile.name||"U").charAt(0).toUpperCase()}
function renderDashboard(){
 $("#medicine-count").textContent=data.medicines.length;$("#appointment-count").textContent=data.appointments.length;$("#habit-count").textContent=data.habits.filter(h=>!h.done).length;
 const items=[...data.medicines.map(x=>({name:x.name,detail:`${x.dose} · Medicine`,time:x.time,icon:"＋"})),...data.appointments.filter(x=>x.date>=todayISO()).map(x=>({name:x.doctor,detail:`Appointment · ${x.date}`,time:x.time,icon:"▣"}))].sort((a,b)=>(a.time||"").localeCompare(b.time||""));
 $("#today-list").innerHTML=items.length?items.map(x=>`<div class="reminder-row"><div class="row-icon">${x.icon}</div><div class="row-main"><b>${escapeHTML(x.name)}</b><small>${escapeHTML(x.detail)}</small></div><span class="row-time">${escapeHTML(x.time||"")}</span></div>`).join(""):empty("No reminders yet. Add a medicine or appointment to get started.");
}
function renderMedicines(){$("#medicine-list").innerHTML=data.medicines.length?data.medicines.map(x=>`<div class="data-row"><div class="row-icon">＋</div><div class="data-info"><b>${escapeHTML(x.name)}</b><small>${escapeHTML(x.dose)} · ${escapeHTML(x.time)} · ${escapeHTML(x.frequency)}</small></div><button class="delete-btn" data-delete="medicines" data-id="${x.id}">Remove</button></div>`).join(""):empty("No medicine reminders added yet.") }
function renderAppointments(){$("#appointment-list").innerHTML=data.appointments.length?data.appointments.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(x=>`<div class="data-row"><div class="row-icon">▣</div><div class="data-info"><b>${escapeHTML(x.doctor)}</b><small>${escapeHTML(x.date)} at ${escapeHTML(x.time)} · ${escapeHTML(x.reason)}</small></div><button class="delete-btn" data-delete="appointments" data-id="${x.id}">Remove</button></div>`).join(""):empty("No appointments added yet.") }
function renderHabits(){$("#habit-list").innerHTML=data.habits.map(x=>`<article class="habit-card ${x.done?"done":""}"><div class="habit-icon">${x.icon||"♡"}</div><h3>${escapeHTML(x.name)}</h3><p>${escapeHTML(x.detail||"Daily health habit")}</p><button data-habit="${x.id}">${x.done?"✓ Completed · Undo":"Mark as complete"}</button></article>`).join("")}
document.addEventListener("click",e=>{const del=e.target.closest("[data-delete]");if(del){data[del.dataset.delete]=data[del.dataset.delete].filter(x=>String(x.id)!==del.dataset.id);saveData();toast("Reminder removed.")}const habit=e.target.closest("[data-habit]");if(habit){const h=data.habits.find(x=>String(x.id)===habit.dataset.habit);h.done=!h.done;saveData()}});
function field(label,name,type="text",placeholder="",required=true){return `<label class="field-label">${label}<input class="field-input" name="${name}" type="${type}" placeholder="${placeholder}" ${required?"required":""}></label>`}
function openDialog(type){currentType=type;const isMed=type==="medicines",isAppt=type==="appointments";$("#dialog-title").textContent=isMed?"Add medicine reminder":isAppt?"Add doctor appointment":"Add daily habit";
 let fields=isMed?field("Medicine name","name","text","e.g. Vitamin tablet")+field("Dose / instructions","dose","text","e.g. 1 tablet")+field("Reminder time","time","time")+field("Frequency","frequency","text","e.g. Once daily"):isAppt?field("Doctor / clinic name","doctor","text","e.g. Dr. Silva")+field("Appointment date","date","date")+field("Appointment time","time","time")+field("Reason for visit","reason","text","e.g. General check-up",false):field("Habit name","name","text","e.g. Stretching")+field("Short description","detail","text","e.g. Stretch for five minutes",false);
 $("#dialog-fields").innerHTML=fields;$("#item-dialog").showModal()}
$("#add-medicine").addEventListener("click",()=>openDialog("medicines"));$("#add-appointment").addEventListener("click",()=>openDialog("appointments"));$("#add-habit").addEventListener("click",()=>openDialog("habits"));
$("#save-item").addEventListener("click",e=>{e.preventDefault();const form=$("#item-form");if(!form.reportValidity())return;const obj=Object.fromEntries(new FormData(form).entries());obj.id=Date.now();if(currentType==="habits"){obj.icon="♡";obj.done=false}data[currentType].push(obj);saveData();$("#item-dialog").close();toast("Saved successfully.")});
$("#save-profile").addEventListener("click",()=>{data.profile={name:$("#profile-name").value.trim(),email:$("#profile-email").value.trim()};saveData();toast("Profile saved.")});
$("#enable-notifications").addEventListener("click",async()=>{if(!("Notification"in window)){toast("Browser notifications are not supported.");return}const result=await Notification.requestPermission();$("#notification-status").textContent=result==="granted"?"Notifications enabled.":"Notification permission not granted.";toast($("#notification-status").textContent)});
function checkReminders(){if(!("Notification"in window)||Notification.permission!=="granted")return;const now=new Date(),date=todayISO(),time=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;data.medicines.forEach(m=>{const key=`${date}-${time}-${m.id}`;if(m.time===time&&!alertHistory[key]){new Notification("CareTime medicine reminder",{body:`Time for ${m.name} (${m.dose}).`});alertHistory[key]=true}});data.appointments.forEach(a=>{const key=`${a.date}-${a.time}-${a.id}`;if(a.date===date&&a.time===time&&!alertHistory[key]){new Notification("CareTime appointment reminder",{body:`Appointment: ${a.doctor}.`});alertHistory[key]=true}})}
$("#today-label").textContent=new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"});
renderAll();setInterval(checkReminders,15000);
