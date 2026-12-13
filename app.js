const chat=document.querySelector('#chat');
const form=document.querySelector('#composer');
const promptBox=document.querySelector('#prompt');
const fileInput=document.querySelector('#file');
const fileInfo=document.querySelector('#fileinfo');

function addMessage(who,text){
  const el=document.createElement('article');
  el.className='message '+(who==='Ти'?'user':'assistant');
  const name=document.createElement('b'); name.textContent=who.toUpperCase();
  const p=document.createElement('p'); p.textContent=text;
  el.append(name,p); chat.append(el); chat.scrollTop=chat.scrollHeight;
}
function localAnalysis(text){
  const t=text.trim();
  if(!t) return 'Я не отримав тексту. Напиши, що саме потрібно проаналізувати.';
  if(/[?]$/.test(t)) return 'Я бачу запитання. У цій демоверсії ще немає підключеної мовної AI-моделі, тому я не можу дати надійну змістовну відповідь. Коли додамо захищений AI-сервер, зможу аналізувати запити глибше.';
  return `Отримано ${t.length} символів у ${t.split(/\\s+/).filter(Boolean).length} словах.\\n\\nКороткий локальний аналіз: повідомлення збережене лише в цій вкладці. Для справжнього аналізу сенсу, зображень і документів потрібно підключити AI-сервіс через сервер — секретний API-ключ не можна вбудовувати в браузерний код.`;
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const text=promptBox.value.trim(); if(!text)return;
  addMessage('Ти',text); promptBox.value='';
  setTimeout(()=>addMessage('J.A.R.V.I.S.',localAnalysis(text)),250);
});
fileInput.addEventListener('change',()=>{
  const f=fileInput.files[0]; if(!f)return;
  fileInfo.textContent=`Додано файл: ${f.name} (${Math.round(f.size/1024)} КБ). У прототипі файл поки не аналізується.`;
});
document.querySelector('#clear').addEventListener('click',()=>{
  chat.replaceChildren(); addMessage('J.A.R.V.I.S.','Історію чату очищено. Чим можу допомогти?');
  fileInfo.textContent=''; fileInput.value='';
});
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));