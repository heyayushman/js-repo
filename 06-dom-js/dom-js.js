// document.getElementById("myButton").addEventListener("click", function() {
//     var newElement = document.createElement("p");
//     newElement.textContent = "This is a new paragraph added to the DOM.";
//     document.body.appendChild(newElement);
// });


const title = document.getElementById("title");
const heading = document.getElementsByClassName("heading");



title.style.color = "yellow";
title.style.backgroundColor = "red"


const tempList = document.querySelectorAll('li');




const tempClassList = document.getElementsByClassName('list-item');

const myUL = document.querySelector('ul');
const listItems = myUL.querySelectorAll('li');
const myConvertedList = Array.from(tempClassList);

myConvertedList.forEach((li) => {
    li.style.color = 'orange';
})

const firstLi = document.querySelector('li:first-child')
firstLi.style.color = 'red'