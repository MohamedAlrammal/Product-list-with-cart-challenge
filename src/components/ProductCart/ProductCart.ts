import { AddToCartEvent } from "../../utils/events.js";
import { ProductCard } from "../ProductCard/ProductCard.js";

type Product = { name: string, price: number, qty: number };

class ProductCart extends HTMLElement {

    products: Product[];

    constructor() {
        super();
        this.products = [];
    }

    connectedCallback() {


        this.render();

        this.addEventListener('addToCartEvent', (event: AddToCartEvent) => {
            const result = this.products.find((val) => val.name == event.data?.name);

            if (result != undefined && event.quantity != undefined) {
                result.qty += event.quantity;
                if (result.qty == 0) {
                    this.products = this.products.filter((product) => result.name != product.name);
                }
            } else if (event.data != undefined) {
                let newProduct = { name: event.data.name, price: event.data.price, qty: 1 };
                this.products.push(newProduct);
            }
            this.render();
        })
    }



    render() {
        if (this.products.length == 0) {
            this.innerHTML = `<article class="cart">

			<h2>Your Cart (0)</h2>

			<img src="./assets/images/illustration-empty-cart.svg" alt="" width="128" height="128">

			<p>Your added items will appear here</p>

		</article>`;
        } else {
            this.innerHTML = `<article class="cart-full">
                <h2>Your Cart (${this.products.reduce((acc, curr) => acc + curr.qty, 0)})</h2>
                <div class="cart-items-list"></div>
                <div class="cart-element-order-total">
                    <span>Order Total</span>
                    <span class="order-total-text">$${this.products.reduce((acc, curr) => acc + curr.price * curr.qty, 0).toFixed(2)}</span>
                </div>
                <div class="cart-element-carbon-neutral">
                   <img src="./assets/images/icon-carbon-neutral.svg" alt=""> 
                   <p>This is a <b>carbon-neutral</b> delivery</p>
                </div>
                <button class="cart-full-confirm-button">Confirm Order</button>
            </article>`
        }

        for (let i = 0; i < this.products.length; i++) {
            let newProduct = this.products[i];

            const cartElement = document.createElement("div");
            const cartElementInfo = document.createElement("div");
            const header = document.createElement("h3");
            const quantity = document.createElement("span");
            const price = document.createElement("span");
            const totalPrice = document.createElement("span");
            const cancelButton = document.createElement("button");
            const description = document.createElement("div");

            header.className = "cart-element-header";
            cartElement.className = "cart-element";
            cartElementInfo.className = "cart-element-info";
            quantity.className = "cart-element-quantity";
            price.className = "cart-element-price";
            totalPrice.className = "cart-element-total-price";
            cancelButton.className = "cart-element-cancel-button";
            description.className = "cart-element-description"


            this.cancelEvent(this.products[i], cancelButton);

            header.textContent = newProduct.name;
            quantity.textContent = `${newProduct.qty}x`;
            price.textContent = `@$${newProduct.price.toFixed(2)}`;
            totalPrice.textContent = `$${(newProduct.price * newProduct.qty).toFixed(2)}`

            description.appendChild(quantity);
            description.appendChild(price);
            description.appendChild(totalPrice);

            //puuting the inner "x" image
            cancelButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
            <path fill="currentColor" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/>
            </svg>`;

            cartElementInfo.appendChild(header);
            cartElementInfo.appendChild(description);

            cartElement.appendChild(cartElementInfo);
            cartElement.appendChild(cancelButton);

            const cart = document.querySelector(".cart-items-list");
            cart?.appendChild(cartElement);
        }
    }


    cancelEvent(product: Product, button: HTMLButtonElement) {
        const cards = document.querySelectorAll(".dessert-card");
        for (let card of cards) {
            if (card.querySelector(".dessert-name")?.textContent == product.name) {
                button.addEventListener('click', () => {
                    const jsonData = {
                        ...product, image: {
                            thumbnail: "",
                            mobile: "",
                            tablet: "",
                            desktop: ""
                        },
                        category: ""
                    }
                    card.dispatchEvent(new AddToCartEvent(jsonData, -1 * product.qty));
                    this.products = this.products.filter((val) => val != product);
                    this.render();
                });
            }
        }
    }
}

export { ProductCart }

