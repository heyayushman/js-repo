const div = document.createElement('div');
console.log(div)

div.className = "main";
div.id = Math.round(Math.random() * 10 + 1);

div.setAttribute('title', 'simple code');
div.style.color = 'cyan';
div.style.fontSize = '25px';
div.style.padding = '15px';

// div.innerText = "Tom & Jerry";

const addText = document.createTextNode("JavaScript");
div.appendChild(addText)

document.body.appendChild(div);

const p = document.createElement('p')
p.innerText = "Welcome to JavaScript"
// const para = document.createTextNode("Welcome to JavaScript")
// p.appendChild(para)
// div.appendChild(p)
document.body.appendChild(p)
p.setAttribute("class", "para")
console.log(p)