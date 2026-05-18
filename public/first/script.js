
let cards = document.querySelectorAll('.card')



cards.forEach((item) => {

  item.addEventListener('click', () => {

    cards.forEach((el) => el.classList.remove('active'))
    item.classList.add('active')
  })

})




