import { AddToCartEvent } from "../../utils/events.js";

class ProductCart extends HTMLElement {

    products: { name: string, price: number, qty: number }[];

    constructor() {
        super();
        this.products = [];
    }

    connectedCallback() {

        this.innerHTML = `<article class="cart">

			<h2>Your Cart (0)</h2>

			<img src="./assets/images/illustration-empty-cart.svg" alt="" width="128" height="128">

			<p>Your added items will appear here</p>

		</article>`;

        this.addEventListener('addToCartEvent', (event: AddToCartEvent) => {
            const result = this.products.find((val) => val.name == event.data?.name);
            if(this.products.length == 0){
                this.innerHTML = `<article class="cart-full">
                <h2>Your Cart (${this.products.length})</h2>
                

                
            </article>`
            }

            if (result != undefined) {
                result.qty += 1;
                for(let cart_element_info of this.querySelectorAll(".cart-element-info")){
                    if(cart_element_info.querySelector("h3")?.textContent == result.name){
                        let description = cart_element_info.querySelector("span");
                        if(description != null){
                            description.textContent = `${result.qty}x @$${result.price.toFixed(2)} @$${(result.qty * result.price).toFixed(2)}`;
                        }
                    }
                }
            } else if (event.data != undefined) {
                let newProduct = {name: event.data.name, price: event.data.price, qty: 1 };
                this.products.push(newProduct);
                //add the new product:
                const cart_element = document.createElement("div");
                cart_element.className = "cart-element"
                const cart_element_info = document.createElement("div")
                cart_element_info.className = "cart-element-info"
                const header = document.createElement("h3")
                const description = document.createElement("span")
                description.className = "cart-element-number"
                const cancelButton = document.createElement("button");
                const cancelImage = document.createElement("img");

                cancelButton.appendChild(cancelImage);
                cancelImage.setAttribute("src", "./assets/images/icon-remove-item.svg");
                header.textContent = event.data.name;
                description.textContent = `${newProduct.qty}x @$${newProduct.price.toFixed(2)} @$${(newProduct.qty * newProduct.price).toFixed(2)}`

                cart_element_info.appendChild(header);
                cart_element_info.appendChild(description);

                cart_element.appendChild(cart_element_info);
                cart_element.appendChild(cancelButton);

                const cart = document.querySelector(".cart-full h2");
                cart?.after(cart_element);
                
                if(cart != null){
                     cart.textContent = `Your Cart (${this.products.length})`;
                }
            }

            

        })

        // const cartElement = document.createElement();
    }
}


/*
<article class="cart-full">
                <div class="cart-element-info">

                    <h3>Classic Tiramisu</h3>

                    <span class="cart-element-number">2x @$5.00 @$10.00</span>

                </div>

                <button><img src="./assets/images/icon-remove-item.svg"></button>
            </article>
 */

export { ProductCart }

