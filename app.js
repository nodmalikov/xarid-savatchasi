'use strict'
window.addEventListener('DOMContentLoaded', () => {
	const products = [
		{ id: 1, name: 'Olma', price: 2 },
		{ id: 2, name: 'Anor', price: 3 },
		{ id: 3, name: 'Behi', price: 5 },
		{ id: 4, name: 'Uzum', price: 4 },
		{ id: 5, name: 'Gilos', price: 3 },
		{ id: 6, name: 'Nok', price: 6 },
	]

	let basketCards = []

	const cardBtns = document.querySelectorAll('.card-btn')
	cardBtns.forEach(cardBtn => {
		cardBtn.addEventListener('click', () => {
			let id = Number(cardBtn.dataset.id)
			let product = products.find(item => item.id === id)

			if (product) {
				let basketProduct = basketCards.find(item => item.id === id)

				if (basketProduct) {
					basketProduct.quantity++
				} else {
					basketCards.push({ ...product, quantity: 1 })
				}
			}
			renderCard()
		})
	})

	function renderCard() {
		const basketModal = document.querySelector('.basket-modal')
		basketModal.innerHTML = ''

		basketCards.forEach(basketCard => {
			const basketCardItem = document.createElement('div')
			basketCardItem.innerHTML = `
			<div class="card" style="width: 18rem; background-color: white;">
          <div class="card-body">
              <h5 class="card-title fs-3 fw-semibold">${basketCard.name}</h5>
              <p class="card-text">With supporting text below as a natural lead-in to additional content.
              </p>
              <div class="d-flex align-items-center justify-content-between mb-3">
                  <span class="card-price d-block text-success fs-4 modal-cart-price">${
										basketCard.price * basketCard.quantity
									}$</span>
                  <span class="card-price d-block text-dark fs-4"><span>${
										basketCard.quantity
									}</span> ta</span>
                  <span class="card-price d-block text-black fs-4"><button class="basket-plus" data-id="${
										basketCard.id
									}">+</button>
                      <button class="basket-minus" data-id="${
												basketCard.id
											}">−</button></span>
              </div>
              <button class="btn btn-danger btn-remove" data-id="${
								basketCard.id
							}">Olib tashlash</button>
          </div>
        </div>
			`
			basketModal.appendChild(basketCardItem)
		})

		const removeBtns = document.querySelectorAll('.btn-remove')
		removeBtns.forEach(removeBtn => {
			removeBtn.addEventListener('click', () => {
				const id = Number(removeBtn.dataset.id)
				basketCards = basketCards.filter(item => item.id !== id)

				renderCard()
			})
		})

		const basketPlus = document.querySelectorAll('.basket-plus')
		basketPlus.forEach(plusBtn => {
			plusBtn.addEventListener('click', () => {
				const id = Number(plusBtn.dataset.id)
				let product = basketCards.find(item => item.id === id)

				if (product) {
					product.quantity++
				}
				renderCard()
			})
		})

		const basketMinus = document.querySelectorAll('.basket-minus')
		basketMinus.forEach(minusBtn => {
			minusBtn.addEventListener('click', () => {
				const id = Number(minusBtn.dataset.id)
				let product = basketCards.find(item => item.id === id)

				if (product) {
					product.quantity--

					if (product.quantity < 1) {
						basketCards = basketCards.filter(item => item.id !== id)
					}
				}

				renderCard()
			})
		})

		const displayPrice = document.querySelector('#total-price')
		let total = 0
		basketCards.forEach(item => {
			total += item.price * item.quantity
		})

		if (displayPrice) {
			displayPrice.textContent = `${total}$`
		}

		const basketInner = document.querySelector('.basket-inner')
		let basketNumber = document.querySelector('#basket-number')
		let totalQuantity = 0

		basketCards.forEach(item => {
			totalQuantity += item.quantity
		})

		if (basketNumber) {
			basketNumber.textContent = totalQuantity
		}

		if (basketInner) {
			basketInner.style.display = totalQuantity > 0 ? 'flex' : 'none'
		}
	}
})
