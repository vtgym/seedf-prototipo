const students=[
  "Ana Beatriz Souza","Bruno Henrique Lima","Camila Oliveira","Daniel Santos",
  "Eduarda Alves","Felipe Martins","Gabriela Costa","João Pedro Silva","Larissa Mendes"
];
const dates=["18/08","19/08","20/08","21/08","22/08","25/08","26/08"];
let attendance=JSON.parse(localStorage.getItem("seedfAttendance")||"null")||students.map((_,i)=>dates.map((_,j)=>(i+j)%4!==0));
const pages={
  presencas:{title:"Presenças",render:renderPresencas},
  provas:{title:"Provas",render:()=>renderList("Próximas provas",[
    ["Matemática","27/08/2026 • 3º A","Avaliação bimestral"],
    ["Programação","02/09/2026 • 3º A","Lógica e fundamentos"],
    ["Engenharia de Software","09/09/2026 • 3º A","UML e processos ágeis"]
  ])},
  atividades:{title:"Atividades",render:()=>renderList("Atividades da turma",[
    ["Mapa mental — Scrum","Entrega: 28/08/2026","Pendente"],
    ["Diagrama de Casos de Uso","Entrega: 01/09/2026","Em andamento"],
    ["Protótipo interativo","Entrega: 05/09/2026","Pendente"]
  ])},
  agenda:{title:"Agenda",render:()=>renderList("Agenda acadêmica",[
    ["Aula de Engenharia de Software","24/08/2026 • 14:00","Sala 12"],
    ["Revisão para prova","27/08/2026 • 15:30","Laboratório"],
    ["Entrega do projeto","05/09/2026 • 23:59","Online"]
  ])},
  notas:{title:"Notas",render:()=>renderNotas()}
};
const content=document.getElementById("appContent"), title=document.getElementById("pageTitle");
document.querySelectorAll(".nav-item").forEach(btn=>btn.onclick=()=>navigate(btn.dataset.page));
function navigate(page){document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));title.textContent=pages[page].title;pages[page].render()}
function renderPresencas(){
 const total=attendance.flat().length, present=attendance.flat().filter(Boolean).length, rate=Math.round(present/total*100);
 content.innerHTML=`<div class="page">
 <div class="grid-cards">
   <div class="card stat"><small>Alunos</small><strong>${students.length}</strong></div>
   <div class="card stat"><small>Presenças registradas</small><strong class="ok">${present}</strong></div>
   <div class="card stat"><small>Faltas registradas</small><strong class="warn">${total-present}</strong></div>
   <div class="card stat"><small>Frequência média</small><strong class="ok">${rate}%</strong></div>
 </div>
 <div class="card">
   <div class="toolbar">
     <div><h2 style="margin:0 0 5px">Controle de frequência</h2><span style="color:#8992a3;font-size:13px">Clique nos círculos para alternar presença e falta.</span></div>
     <div class="field"><label>Turma</label><select><option>3º A — Informática</option><option>3º B — Informática</option></select></div>
   </div>
   <div class="attendance-wrap"><table class="attendance"><thead><tr><th>ALUNO</th>${dates.map(d=>`<th>${d}</th>`).join("")}</tr></thead>
   <tbody>${students.map((s,i)=>`<tr><td class="student">${s}</td>${dates.map((_,j)=>`<td><button class="check ${attendance[i][j]?'present':'absent'}" data-i="${i}" data-j="${j}">${attendance[i][j]?'✓':'×'}</button></td>`).join("")}</tr>`).join("")}</tbody></table></div>
   <div class="legend"><span><i class="dot green"></i>Presente</span><span><i class="dot red"></i>Falta</span></div>
 </div></div>`;
 document.querySelectorAll(".check").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=+b.dataset.j;attendance[i][j]=!attendance[i][j];localStorage.setItem("seedfAttendance",JSON.stringify(attendance));renderPresencas();showToast("Frequência atualizada");});
}
function renderList(heading,items){content.innerHTML=`<div class="page"><div class="card"><h2 style="margin-top:0">${heading}</h2><div class="list">${items.map(x=>`<div class="list-item"><div><strong>${x[0]}</strong><div style="color:#8992a3;font-size:13px;margin-top:5px">${x[1]}</div></div><span class="badge">${x[2]}</span></div>`).join("")}</div></div></div>`}
function renderNotas(){content.innerHTML=`<div class="page"><div class="card"><h2 style="margin-top:0">Notas dos alunos</h2><div class="list">${students.map((s,i)=>{const n=(6.5+(i%4)*0.7).toFixed(1);return `<div class="list-item"><div><strong>${s}</strong><div style="color:#8992a3;font-size:13px;margin-top:5px">Média do bimestre</div></div><span class="badge">${n}</span></div>`}).join("")}</div></div></div>`}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
document.getElementById("themeBtn").onclick=()=>{document.body.classList.toggle("dark");document.getElementById("themeBtn").textContent=document.body.classList.contains("dark")?"☀ Modo claro":"☾ Modo escuro"};
document.getElementById("logoutBtn").onclick=()=>showToast("Protótipo: saída simulada");
navigate("presencas");
