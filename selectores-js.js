//  1
let p1 = document.querySelector("p");
p1.textContent = "hola que tal";

// 2
let p2 = document.querySelectorAll("p")[1];
let a2p2 = document.querySelectorAll("a")[1];
a2p2.href = "https://www.google.com";

//3
let milista = document.querySelector("#milista");
let hijos = milista.children;
let penultimoHijo = hijos[hijos.length - 2];

// 4
let p = document.getElementsByTagName("p");
let ej4 = p[p.length - 1];
ej4.removeAttribute("class");

// 5
const h3 = document.createElement("h3");
h3.textContent = "Soy un h3";
document.body.append(h3);

// 6
let newSpan = document.createElement("span");
newSpan.textContent = "soy un span";
h3.appendChild(newSpan);

// 7
let aqui = document.createElement("a");
aqui.textContent = "aqui";
aqui.href = "https://google.com";
p2.appendChild(aqui);

// 8
let hero = document.querySelectorAll(".hero p");
for (let i = 0; i < hero.length; i++) {
  hero[i].toggleAttribute("class");
}

// 9
let ultimoElemento = document.body.lastElementChild;

// 10
let p1hermano = p1.nextElementSibling;

// 11
ultimoElemento.remove();

// 12
let img = document.querySelectorAll('img[src="cambiame"]');
for (image of img) {
  image.src = "cambiado";
}

// 13
p1.className = "claseejemplo";

// 14
let ul = document.querySelectorAll("ul");

for (let i of ul) {
  if (i.children.length == 2) {
    let li = document.createElement("li");
    li.textContent = "tercer elemento";
    i.append(li);
  }
}

// 15
let padrep = p1.parentElement;

// 16
let hermanop = p1.previousElementSibling;

// 17
let container = document.querySelector("div.container");
container.style.backgroundColor = "red";

// 18
let pid = document.querySelector("p#text");
pid.innerHTML = "<a href='https://google.com'>google</a>";

// 19
let eustakio = document.getElementsByClassName("eustakio");

// 20
let paisa = document.getElementById("paisa");

// 21
let primerP = document.querySelector("div > p:first-child");

// 22
let enlaces = document.getElementsByTagName("a");
let penultimoEnlace = enlaces[enlaces.length - 2];

// 23
let divp = document.querySelectorAll("div p:nth-last-child(3)");
divp[0].classList.toggle("portatil");

// 24
let li = document.getElementsByTagName("li");
let lipadre = li[0].parentElement;

// 25
let ol = document.querySelectorAll("ol");
let ol2 = [];
for (let e of ol) {
  if (e.querySelectorAll("li").length == 2) {
    ol2.push(e);
  }
}

for (let e of ol2) {
  let newElement = document.createElement("li");
  newElement.textContent = "nuevo elemento";

  let liitems = e.querySelectorAll("li");

  e.insertBefore(newElement, liitems[1]);
}

// 26
let ultimop = p[p.length - 1];
ultimop.textContent = "ultimo p";
ultimop.classList.add("azul");

// 27
let div = document.getElementsByTagName("div");

for (let e of div) {
  if (e.className) {
    e.classList.add("container");
  }
}

// 28
let img2 = document.getElementsByTagName("img");
let ultimaimg = img2[img2.length - 1];
let alt = ultimaimg.alt;

// 30
let h1 = document.getElementsByTagName("h1")[0];
h1.style.fontSize = "40px";
h1.style.color = "orange";
h1.style.textAlign = "right";

// 31
let p3 = document.createElement("p");
p3.textContent = "Soy el párrafo 3";
let div31 = document.getElementById("parrafos");
div31.append(p3);

// 32
let p4 = document.createElement("p");
p4.textContent = "soy el párrafo 1.5";
p32 = div31.getElementsByTagName("p")[1];
div31.insertBefore(p4, p32);

// 33
let p33 = document.createElement("p");
p33.textContent = "soy el primero";
ul[0].prepend(p33);

// 34
// let clase = document.querySelector(".clase");
// clase.remove();

// 35
let ol35 = document.querySelector("ol");
let li35 = ol35.querySelector("li");
let a35 = document.createElement("a");
a35.textContent = "nuevo enlace";
a35.href = "http://www.google.com";
li35.replaceWith(a35);

// 36
let img36 = document.querySelectorAll(".img");
for (let img of img36) {
  img.removeAttribute("title");
}

// 37
for (let e of p) {
  e.textContent += ".";
}

// 38
let article = document.querySelectorAll("section.products article.oferta");
for (let e of article) {
  e.setAttribute("data-iva", "0");
}

// 39
for (let e of ul) {
  if (e.children.length >= 3) {
    e.children[2].textContent += " Modificado";
  }
}

// 40
let p40 = document.getElementsByClassName("preparado");
for (let e of p40) {
  e.classList.add("porelasterisco");
}

// 41
let newDiv = document.createElement("div");
newDiv.className = "pepaino";
newDiv.style.border = "1px solid red";
let p411 = document.createElement("p");
p411.textContent = "primer p";
p411.className = "pepaino";
let p412 = document.createElement("p");
p412.textContent = "segundo p";
p412.style.border = "1px solid red";
newDiv.append(p411, p412);
document.body.append(newDiv);

// 42
for (let e of ul) {
  let primerHijo = e.firstChild;
  let ultimoHijo = e.lastChild;
  let segundoHijo = e.children[1];
  let penultimoHijo = e.children[e.children.length - 2];
  primerHijo.style.color = "blue";
  ultimoHijo.style.color = "blue";
  segundoHijo.style.color = "blue";
  penultimoHijo.style.color = "blue";
}

// 43
let spans = document.querySelectorAll("div.padre > p > span");
for (let span of spans) {
  span.parentElement.parentElement.style.borderColor = "blue";
}
