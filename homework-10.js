//Задание № 2 — импорт данных продуктов

import { products } from './products.js';
console.log(products)

const productTemplate = document.getElementById ("product-template")
const productList = document.getElementById ("product-list")

//console.log(productTemplate)

//console.log(productTemplate.content)

// Задание № 3 — шаблон и рендеринг карточек

// products.forEach(product => {
//   const productClone = productTemplate.content.cloneNode(true)
//   productClone.querySelector('.card__image').src = product.image;
//   productClone.querySelector('.card__image').alt = product.alt;
//   productClone.querySelector('.card__category').textContent = product.category;
//   productClone.querySelector('.card__name').textContent = product.name;
//   productClone.querySelector('.card__description').textContent = product.description;

//   const ingredientItems = productClone.querySelectorAll('.compound__item');
//   ingredientItems.forEach((item, index) => {
//     item.textContent = product.ingredients[index];
//   });
//   productClone.querySelector('.card__price span').textContent = `${product.price.toLocaleString('ru-RU')} ₽`;
  
//   productList.appendChild(productClone);
// });


// Задание № 4 — reduce()

const productDescriptions = products.reduce ((acc, product) => {
  acc[product.name] = product.description;
  return acc;
} , {});

console.log(productDescriptions);

// Задание № 5 — выбор количества карточек

function getCardCount() {
  const answer = prompt('Сколько карточек отобразить? От 1 до 5');
  const count = Number(answer);

  if (!Number.isInteger(count) || count < 1 || count > 5) {
    alert('Введите целое число от 1 до 5');
    return getCardCount();
  }

  return count;
}

function renderProducts(productsToRender) {
  productsToRender.forEach(product => {
    const productClone = productTemplate.content.cloneNode(true);

    productClone.querySelector('.card__image').src = product.image;
    productClone.querySelector('.card__image').alt = product.alt;
    productClone.querySelector('.card__category').textContent = product.category;
    productClone.querySelector('.card__name').textContent = product.name;
    productClone.querySelector('.card__description').textContent = product.description;

    const ingredientItems = productClone.querySelectorAll('.compound__item');

    ingredientItems.forEach((item, index) => {
      item.textContent = product.ingredients[index];
    });

    productClone.querySelector('.card__price span').textContent =
      `${product.price.toLocaleString('ru-RU')} ₽`;

    productList.appendChild(productClone);
  });
}


const cardCount = getCardCount();

renderProducts(products.slice(0, cardCount));