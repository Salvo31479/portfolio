let table = document.querySelector('.table')

let amountBoxes = 754
table.style.padding = '20px'


for (let i = 0; i < amountBoxes; i++) {

  let box = document.createElement('div')

  box.classList.add('box')
  box.style.borderRadius = '5px'
  table.append(box)

  box.addEventListener('mouseenter',
    () => setColors(box))

  box.addEventListener('mouseleave',
    () => removeColors(box))

}


let arr = ['orange', 'white', 'gray', 'red', 'blue', 'puprle',]

function rand() {

  return Math.floor(Math.random() * 256)

}

function setColors(square) {
  let x = Math.floor(Math.random() * arr.length)
  // square.style.background = 'white'

  square.style.background = `rgb(${rand()}, ${rand()}, ${rand()})`
}


function removeColors(square) {
  square.style.background = ''
}




