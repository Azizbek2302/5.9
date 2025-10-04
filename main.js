
let ism = prompt("Ismingizni kiriting:");
let familya = prompt("Familiyangizni kiriting:");
let yosh = prompt("Yoshingizni kiriting:");
let tanlov = prompt("Ism qanday chiqarilsin?\n1 - Katta harflarda\n2 - Kichik harflarda");


if (tanlov == "1") {
  ism = ism.toUpperCase();
  familya = familya.toUpperCase();
} else if (tanlov == "2") {
  ism = ism.toLowerCase();
  familya = familya.toLowerCase();
}


let box = document.createElement("div");
box.style.backgroundColor = "black";
box.style.color = "white";
box.style.padding = "20px";
box.style.width = "400px";
box.style.borderRadius = "30px";
box.style.fontSize = "20px";
box.style.fontFamily = "Arial";
box.style.fontWeight = "bold";
document.body.appendChild(box);


let p1 = document.createElement("p");
p1.innerHTML = "1. Ism: " + ism;

let p2 = document.createElement("p");
p2.innerHTML = "2. Familya: " + familya;

let p3 = document.createElement("p");
p3.innerHTML = "3. Yosh: " + yosh;

box.appendChild(p1);
box.appendChild(p2);
box.appendChild(p3);
