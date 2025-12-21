//alert("bonjour la li2");
//var x = 10;
//let y = 3.5;
//alert(typeof x)
//let age= prompt("veuillez donner votre age")
//alert("l'age est" +age)
//let age= prompt("veuillez donner votre age")
//if(age<=17){
    //alert("acces denied");
//}
//else{
    //alert("bienvenue");
//}
//let nombre= prompt("veuillez donner un nombre")
 //let i=1;
 //while(i<=10){
 //alert(nombre +"*"+ i+"=" + nombre*i);
//i++;
//}
//let today = new Date()
//alert(today)
//function valider(){
   //let pswd1= document.getElementById("pswd1").value;
    //alert(pswd1);
//}
//function valider(){
    //let pswd1=document.getElementById("pswd1").value;
    //let pswse=document.getElementById("pswse").value;
//if(pswd1==pswse){
    //alert("les deux mots de passe sont indentique");
    
//}
//else{
   //alert("veuillez taper un bon mot de passe");
//}}
var nombre=10;
var nom='abdou';
console.log(nombre);
console.log(nom);
function calculer_age(){
var annee;
annee=prompt("veuillez entrer votre annee de naissance")
var age=2025-annee;
//console.log(age);
alert(age);
return true;
}
/*const fruits=["orange","fraise","pomme"];
for(let fruit in fruits){
alert(fruits[fruit]);
}*/
/*var nvfruit=prompt("veuillez donner un nouveau fruit");
fruits.push(nvfruit);*/
var indice=prompt("donnez l'indice de l'element");
fruits.pop(fruits[indice])
for(let fruit in fruits){
alert(fruits[fruit]);
}
function today(){
    var date =new Date();
    alert(date);
}