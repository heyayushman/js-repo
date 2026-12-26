const parent = document.querySelector('.main');
// console.log(parent)
// console.log(parent.children)
// console.log(parent.children[1].innerHTML)

// for(let i = 0; i < parent.children.length; i++){
//     let element = parent.children[i].innerHTML;
//     console.log(element);
// }

parent.children[1].style.color = 'red';
console.log(parent.firstElementChild)
console.log(parent.lastElementChild)


const dayOne = document.querySelector('.day');
// console.log(dayOne);
// console.log(dayOne.parentElement);
// console.log(dayOne.nextElementSibling);
 
console.log("Nodes: ", parent.childNodes)


// const my_list = document.querySelectorAll('li')

// my_list.forEach((l) => {
//     l.style.color = 'red'
// })

const classList = document.getElementsByClassName('list_item')
// getElementsByClassName provides an HTMLCollection, but forEach method cannot be used here
// to implement forEach method, we need to convert HTMLCollection into an Array

const convertedList = Array.from(classList)