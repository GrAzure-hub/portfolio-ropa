const collections = [
  {
    id: 'temporada',
    label: 'Temporada',
    start: 1,
  },
  {
    id: 'ofertas',
    label: 'Ofertas',
    start: 5,
  },
  {
    id: 'promos',
    label: 'Promos',
    start: 9,
  },
]

collections.forEach((collection) => {
  collection.products = Array.from({ length: 4 }, (_, index) => {
    const number = collection.start + index

    return {
      title: `Prenda de muestra ${String(number).padStart(2, '0')}`,
      image: `image/tiendaeditada/webp/${number}_800x800.webp`,
    }
  })
})

const productDialog = document.querySelector('#product-dialog')
const dialogImage = document.querySelector('#dialog-image')
const dialogCollection = document.querySelector('#dialog-collection')
const dialogTitle = document.querySelector('#dialog-title')
const dialogCounter = document.querySelector('#dialog-counter')
const contactForm = document.querySelector('#contact-form')
const formStatus = document.querySelector('#form-status')
let activeCollection
let activeIndex = 0
let activeTrigger

function renderCollections() {
  collections.forEach((collection) => {
    const grid = document.querySelector(`[data-collection="${collection.id}"]`)

    if (!grid) {
      throw new Error(`No se encontró la colección ${collection.label}.`)
    }

    grid.innerHTML = collection.products
      .map((product, index) => `
        <article class="producto-item">
          <button
            class="producto-miniatura"
            type="button"
            data-collection="${collection.id}"
            data-index="${index}"
            aria-label="Ver ${product.title}"
          >
            <img class="producto-miniatura__image" src="${product.image}" alt="Fotografía de moda de muestra ${String(collection.start + index).padStart(2, '0')}" loading="lazy" decoding="async" />
            <span class="producto-miniatura__frame" aria-hidden="true">
              <img src="image/tiendaeditada/webp/selector800x800.webp" alt="" />
            </span>
            <span class="producto-miniatura__action">Ver detalle ↗</span>
          </button>
          <div class="producto-item__copy">
            <h3>${product.title}</h3>
            <p>Ficha y precio adaptables</p>
          </div>
        </article>
      `)
      .join('')
  })
}

function updateDialog() {
  const product = activeCollection.products[activeIndex]
  const productNumber = activeCollection.start + activeIndex

  dialogImage.src = product.image
  dialogImage.alt = `Fotografía de moda de muestra ${String(productNumber).padStart(2, '0')}`
  dialogCollection.textContent = activeCollection.label
  dialogTitle.textContent = product.title
  dialogCounter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(activeCollection.products.length).padStart(2, '0')}`
}

function moveDialog(direction) {
  activeIndex = (activeIndex + direction + activeCollection.products.length) % activeCollection.products.length
  updateDialog()
}

function closeDialog() {
  if (productDialog.open) {
    productDialog.close()
  }
}

renderCollections()

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('.producto-miniatura')

  if (!trigger) {
    return
  }

  activeCollection = collections.find((collection) => collection.id === trigger.dataset.collection)
  activeIndex = Number(trigger.dataset.index)
  activeTrigger = trigger

  if (!activeCollection || !activeCollection.products[activeIndex]) {
    throw new Error('No se encontró la prenda seleccionada.')
  }

  updateDialog()
  productDialog.showModal()
})

document.querySelector('#dialog-close').addEventListener('click', closeDialog)
document.querySelector('#dialog-previous').addEventListener('click', () => moveDialog(-1))
document.querySelector('#dialog-next').addEventListener('click', () => moveDialog(1))

productDialog.addEventListener('click', (event) => {
  if (event.target === productDialog) {
    closeDialog()
  }
})

productDialog.addEventListener('close', () => {
  activeTrigger?.focus()
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && productDialog.open) {
    event.preventDefault()
    closeDialog()
  } else if (productDialog.open && event.key === 'ArrowLeft') {
    moveDialog(-1)
  } else if (productDialog.open && event.key === 'ArrowRight') {
    moveDialog(1)
  }
})

contactForm.addEventListener('submit', (event) => {
  event.preventDefault()
  contactForm.reset()
  formStatus.textContent = 'Demostración: no se envió ni se guardó información.'
})

contactForm.addEventListener('input', () => {
  formStatus.textContent = 'Demostración: no se envía ni se guarda información.'
})
