/*function afficher_cours(){
const cours=["HTML","CSS","JS"];
let ul=document.getElementById("liste");
// ul.innerHTML="bonjour";
for(let i=0;i<cours.length;i++){let li=document.createElement("li");
 li.textContent=cours[i];
// alert(cours[i]);
 ul.appendChild(li);
}

}*/
/*function changer(){
    let k=document.getElementById('para');
    k.innerHTML="Nous faisons un TP de devweb 1";
    k.style.color="red";
}*/
/*function modifier(){
    let z=document.querySelector('p');
    z.innerHTML="bonjour Bousso";
}*/
function modifierchamp(){
let x=document.getElementById('p1');
x.textContent="l'examen est repousse pour l'instant";
x.innerHTML="<strong> l'examen est repousse pour l'instant </strong> "; 
}
function changeimage(){
    let t=document.getElementById('mon image');
    t.setAttribute('src','../IMAGES/Hugo.jpg');
}
/*function ajouter(){
    let x=document.getElementById('n2');
    let v=document.createElement('p');
    v.textContent="ajouter un paragraphe";
    x.appendChild(v);
}*/
function modifiertitre(){
    let x=document.getElementById('titre');
   x.textContent="MON PAGE WEB";
   /* x.innerHTML="votre page web";
    x.style.color="red";*/
    x=prompt("Modifier le titre de la page");
    console.log(x);
    
}
function ajouter(){
    let k=document.getElementById('para');
     k=prompt("ajouter un paragraphe");
     console.log(k);
   /* k.textContent="mon paragraphe";
    k.style.textAlign=("center");*/
}
function changer(){
    let b=document.getElementById('c');
    b.style.background=("blue");
}
function modesombre(){
    let a = document.getElementById('c');
    a.style.background=("black");
    a.style.color= ("white");
}
function modeclair(){
    let c = document.getElementById('c');
    c.style.background=("white");
   c.style.color= ("black");
}