const questions=[
{q:"Que signifie HTML ?",a:["HyperText Markup Language","High Transfer Machine Link","Home Tool Markup List"],c:0},
{q:"Quelle balise donne le titre principal d’une page ?",a:["<title>","<h1>","<header>"],c:1},
{q:"Quel attribut indique la destination d’un lien ?",a:["src","href","action"],c:1},
{q:"Quel élément relie une feuille de style externe ?",a:["<style>","<css>","<link>"],c:2},
{q:"Quelle propriété CSS change la couleur du texte ?",a:["font-color","color","text-style"],c:1},
{q:"Quelle balise HTML représente la navigation principale ?",a:["<nav>","<menuitem>","<aside>"],c:0},
{q:"Quel type de donnée est renvoyé par une comparaison JavaScript ?",a:["String","Boolean","Array"],c:1},
{q:"Quelle méthode sélectionne un élément par son identifiant ?",a:["getElementById()","queryAll()","findClass()"],c:0},
{q:"Quel attribut rend un champ de formulaire obligatoire ?",a:["needed","required","validate"],c:1},
{q:"Quel code de statut HTTP indique une page trouvée ?",a:["200","404","500"],c:0}];
const form=document.querySelector('#quiz-form');
questions.forEach((item,i)=>{const field=document.createElement('fieldset');field.className='question';const legend=document.createElement('legend');legend.textContent=`${i+1}. ${item.q}`;field.append(legend);item.a.forEach((answer,j)=>{const label=document.createElement('label');label.className='choice';const input=document.createElement('input');input.type='radio';input.name=`q${i}`;input.value=j;input.required=false;label.append(input,document.createTextNode(' '+answer));field.append(label)});form.append(field)});
const submit=document.createElement('button');submit.type='submit';submit.className='button';submit.textContent='Valider mes réponses';form.append(submit);
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
form.addEventListener('submit',event=>{
  event.preventDefault();
  let score=0;
  const corrections=questions.map((item,i)=>{
    const picked=form.querySelector(`input[name="q${i}"]:checked`);
    const chosenIndex=picked?Number(picked.value):-1;
    const chosen=chosenIndex<0?'Aucune réponse':item.a[chosenIndex];
    const ok=chosenIndex===item.c;
    if(ok)score++;
    return `<li class="${ok?'is-correct':'is-incorrect'}"><strong>${i+1}. ${escapeHtml(item.q)}</strong><p>Ta réponse : <code>${escapeHtml(chosen)}</code></p><p>Bonne réponse : <code>${escapeHtml(item.a[item.c])}</code></p><span class="answer-state">${ok?'Correcte ✓':'Incorrecte ✗'}</span></li>`;
  }).join('');
  const result=document.querySelector('#resultat');
  result.innerHTML=`<p class="eyebrow">Résultat du quiz</p><h2>Ta note : ${score} / ${questions.length}</h2><p>${score>=8?'Très bien !':score>=5?'Bon début, continue !':'Relis les notions puis réessaie.'}</p><h3>Correction complète · ${questions.length} questions</h3><ol>${corrections}</ol>`;
  result.hidden=false;
  result.scrollIntoView({behavior:'smooth',block:'start'});
});