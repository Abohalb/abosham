const API = 'https://syraia.free.nf/api.php'; // <-- API endpoint

// تحقق من تسجيل الدخول
if(location.pathname.endsWith('index.html')){
  if(localStorage.getItem('abosham_logged') !== '1'){
    location.href = 'admin.html';
  }
}

document.getElementById && document.addEventListener('DOMContentLoaded', ()=>{
  const statusEl = document.getElementById('status');
  const addBtn = document.getElementById('addBtn');
  const refreshBtn = document.getElementById('refreshBtn');
  const logoutBtn = document.getElementById('logout');

  if(addBtn) addBtn.addEventListener('click', addUser);
  if(refreshBtn) refreshBtn.addEventListener('click', getUsers);
  if(logoutBtn) logoutBtn.addEventListener('click', ()=>{ localStorage.removeItem('abosham_logged'); location.href='admin.html'; });

  getUsers();
});

async function fetchJson(url, options){
  try{
    const res = await fetch(url, options);
    // محاولة قراءة JSON أو إظهار خطأ واضح
    const txt = await res.text();
    try{ return JSON.parse(txt); } catch(e){ throw new Error('استجابة غير JSON من الخادم: '+txt); }
  } catch(err){
    throw err;
  }
}

async function getUsers(){
  const tbody = document.querySelector('#usersTable tbody');
  tbody.innerHTML = '<tr><td colspan="5">جاري التحميل...</td></tr>';
  try{
    const users = await fetchJson(API);
    if(!Array.isArray(users)) throw new Error('تنسيق البيانات غير صحيح');
    tbody.innerHTML = '';
    users.forEach((u,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${escapeHtml(u.name||'')}</td><td>${escapeHtml(u.password||'')}</td><td style="max-width:240px;word-break:break-all">${escapeHtml(u.link||'')}</td><td>${escapeHtml(u.duration||'')}</td>
      <td>
        <button onclick="deleteUser(${i})">حذف</button>
        <button onclick="renewUser(${i})">تجديد</button>
      </td>`;
      tbody.appendChild(tr);
    });
    if(users.length===0) tbody.innerHTML = '<tr><td colspan="5">لا يوجد مستخدمون بعد</td></tr>';
  } catch(e){
    tbody.innerHTML = '<tr><td colspan="5">خطأ في الاتصال بالـ API — تحقق من CORS أو رابط الـ API</td></tr>';
    console.error(e);
  }
}

async function addUser(){
  const name = document.getElementById('name').value.trim();
  const password = document.getElementById('password').value.trim();
  const link = document.getElementById('link').value.trim();
  const duration = document.getElementById('duration').value.trim();
  if(!name || !password || !link || !duration){ alert('يرجى ملء كل الحقول'); return; }
  try{
    const res = await fetchJson(API, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name,password,link,duration})});
    if(res && res.status === 'success'){
      alert(res.message || 'تمت الإضافة');
      clearForm();
      getUsers();
    } else {
      alert(res.message || 'خطأ أثناء الإضافة');
    }
  } catch(e){
    alert('فشل الاتصال بالـ API: '+e.message);
  }
}

async function deleteUser(index){
  if(!confirm('هل تريد حذف المستخدم؟')) return;
  try{
    const res = await fetchJson(API, {method:'DELETE', body: new URLSearchParams({index})});
    if(res && res.status === 'success'){ getUsers(); } else { alert(res.message || 'خطأ أثناء الحذف'); }
  } catch(e){ alert('فشل الاتصال: '+e.message); }
}

async function renewUser(index){
  const extra = prompt('أدخل عدد الأيام لتجديد الاشتراك:');
  if(!extra || isNaN(extra)) return;
  try{
    const users = await fetchJson(API);
    if(!Array.isArray(users) || !users[index]){ alert('المستخدم غير موجود'); return; }
    const newDuration = (parseInt(users[index].duration||0) + parseInt(extra));
    const res = await fetchJson(API, {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({index, duration: newDuration})});
    if(res && res.status === 'success'){ alert('تم التجديد'); getUsers(); } else { alert(res.message || 'خطأ أثناء التجديد'); }
  } catch(e){ alert('فشل الاتصال: '+e.message); }
}

function clearForm(){
  ['name','password','link','duration'].forEach(id=> document.getElementById(id).value = '');
}

function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
