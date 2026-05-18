const products = {
  crazy: {
    name: 'Crazy',
    img: 'img/crazy.png',
    count: 0,
    price: 31000,
    get totalSum() {
      return this.price * this.count
    }
  },
  light: {
    name: 'Light',
    img: 'img/light.png',
    count: 0,
    price: 26000,
    get totalSum() {
      return this.price * this.count
    }
  },
  cheeseburger: {
    name: 'CheeseBurger',
    img: 'img/cheeseBurger.png',
    count: 0,
    price: 29000,
    get totalSum() {
      return this.price * this.count
    }
  },
  dburger: {
    name: 'dBurger',
    img: 'img/dBurger.png',
    count: 0,
    price: 24000,
    get totalSum() {
      return this.price * this.count
    }
  },
}

// Кнопки добавление продукта в корзину (снизу)
let btns = document.querySelectorAll('.card__item_btn'),

  // Закрыть коризну  
  close = document.querySelector('.close'),
  // Сама корзина
  menu = document.querySelector('.basket__inner'),
  // Содержимое корзины
  list = document.querySelector('.basket__list'),
  // Общая сумму в корзине
  totalPriceMenu = document.querySelector('.basket__down_price'),

  order = document.querySelector('.basket__down'),

  // Общее количество продуктов
  allCount = document.querySelector('.basket__span'),

  basketBtn = document.querySelector('.basket')


btns.forEach((btn) => btn.addEventListener('click', () => plusOrMinus(btn)))


function plusOrMinus(btn) {

  let btnAttr = btn.closest('.card').getAttribute('id')

  products[btnAttr].count++


  basket()
}


function basket() {

  let productArr = []
  let totalCount = 0

  for (const key in products) {

    let pk = products[key]

    let card = document.querySelector(`#${pk.name.toLowerCase()}`)
    let indicator = card.querySelector('.card__span')


    if (pk.count) {
      indicator.classList.add('active')
      indicator.innerHTML = pk.count
      productArr.push(pk)
      totalCount += pk.count
    }

    allCount.classList.add('active')
    allCount.innerHTML = totalCount
  }

  list.innerHTML = productArr.map((item) => menuItem(item)).join('')
  totalPriceMenu.innerHTML = totalItemSumm()
}



function menuItem({ img, totalSum, count, name }) {


  return `
  <div class="basket__list_item" id="${name.toLowerCase()}__card">
    <div class="basket__list_left">
      <img src="${img}" alt="crazy">
    <div class="basket__list_desc">
      <h4 class="basket__list_desc-title">${name}</h4>
      <p class="basket__list_desc-text">${totalSum} сум</p>
    </div>
 </div>

  <div class="basket__btns">
    <button class="basket__btn minus" data-symbol="-">-</button>
    <output class="basket__count">${count}</output>
    <button class="basket__btn plus" data-symbol="+">+</button>
  </div>
 </div>
  `
}




function totalItemSumm() {

  let summ = 0

  for (const key in products) {
    summ += products[key].totalSum
  }

  return summ
}

// window.print()
window.addEventListener('click', (e) => {

  const symbol = e.target.dataset.symbol

  const parent = e.target.closest('.basket__list_item')

  const itemId = parent?.getAttribute('id').split('__')[0]


  if (parent) {

    symbol === '+' ? products[itemId].count++ : products[itemId].count--

    basket()
  }

})

basketBtn.addEventListener('click', () => {
  menu.classList.add('active')
})

close.addEventListener('click', () => {
  menu.classList.remove('active')
})



// Чек

let check = document.querySelector('.print')

order.addEventListener('click', () => {

  const orderProducts = Object.values(products).filter((item) => item.count > 0)


  const itemsHtml = orderProducts.map((item) => {
    return `
 <div class="print">
    <div class="print__header">
      <img src="./img/logo.svg" alt="">
      dBurger
    </div>

    <div class="print__body">
      <p class="print__name">${item.name}</p>
      <p class="print__count">${item.count}</p>
      <p class="print__price">${item.price}</p>
    </div>
    <div class="print__footer">Общая сумма: ${totalItemSumm()} </div>
  </div>
  `
  })
  console.log(itemsHtml)

  check.innerHTML = itemsHtml
  window.print()

})

