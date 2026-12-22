const telefone = '5516992257226';
const dia = document.querySelector('#dia');
const hora = document.querySelector('#hora');
const erro = document.querySelector('#erro');
const link = mensagem => `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
const agora = new Date();
const dataLocal = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
dia.min = dataLocal(agora);
for(let minutos=480; minutos<=1020; minutos+=30){const valor=`${String(Math.floor(minutos/60)).padStart(2,'0')}:${String(minutos%60).padStart(2,'0')}`;hora.add(new Option(valor,valor));}
function validarDia(){if(!dia.value)return false;const d=new Date(dia.value+'T00:00:00');return d.getDay()!==0&&d.getDay()!==6&&dia.value>=dataLocal(new Date());}
dia.addEventListener('change',()=>{erro.textContent=validarDia()?'':'Selecione uma data futura ou de hoje, de segunda a sexta-feira.';});
document.querySelector('#agenda').addEventListener('submit',e=>{e.preventDefault();if(!validarDia()){erro.textContent='Escolha um dia de segunda a sexta-feira.';return;}const visita=new Date(`${dia.value}T${hora.value}:00`);if(visita<new Date()){erro.textContent='Escolha um horário que ainda não passou.';return;}const data=new Date(dia.value+'T00:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});erro.textContent='';window.open(link(`Olá, gostaria de agendar uma visita no horário de ${data} às ${hora.value}`),'_blank','noopener,noreferrer');});
document.querySelector('#contato').href=link('Olá, vi o seu Espaço através do site.');
