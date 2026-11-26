var LOGO="img/logo.jpg";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function v(i){return document.getElementById(i).value.trim()}
var CAMPOS=["exp","cli","cod","po","tot","ini","fim"];
function salvar(){try{var o={};CAMPOS.forEach(function(i){o[i]=document.getElementById(i).value});localStorage.setItem("etiquetas.campos",JSON.stringify(o))}catch(e){}}
function carregar(){try{var o=JSON.parse(localStorage.getItem("etiquetas.campos")||"null");if(o)CAMPOS.forEach(function(i){if(o[i]!==undefined)document.getElementById(i).value=o[i]})}catch(e){}}
function gerar(){salvar();
 var tot=Math.max(1,parseInt(v("tot"))||1),ini=Math.max(1,parseInt(v("ini"))||1),fim=Math.max(ini,parseInt(v("fim"))||tot);
 var h="",cod=v("cod"),n,num;
 for(n=ini;n<=fim;n++){
  num=(n<10?"0":"")+n;
  h+='<div class="lbl"><table class="tb">'+
  '<tr class="r1"><td><img src="'+LOGO+'" alt="Wheaton">'+num+'/'+tot+'</td></tr>'+
  '<tr class="r2"><td>Exportador:<br>'+esc(v("exp"))+'</td></tr>'+
  '<tr class="r3"><td>Cliente:<br>'+esc(v("cli"))+'</td></tr>'+
  '<tr class="r4"><td>'+(cod?'<small>'+esc(cod)+'</small>':'')+'P.O '+esc(v("po"))+'</td></tr>'+
  '</table></div>';
 }
 document.getElementById("sheet").innerHTML=h;
 document.getElementById("info").textContent=(fim-ini+1)+" etiqueta(s) geradas: "+ini+" a "+fim+" de "+tot+".";
}
function imprimir(){gerar();setTimeout(function(){window.print()},200)}
carregar();
gerar();
