//make the product card generic (accepts attributes for its name, image, ..etc)
//add the css required and add a click event listener to change the button to counter.
//add the custom event that will be trigerred when the button is clicked or the counter is changed.
import { AddToCartEvent } from "../../utils/events.js";

const MOBILE_WIDTH = 500;
const TABLET_WIDTH = 1024;

const MOBILE_IMAGE_WIDTH = 654;
const MOBILE_IMAGE_HEIGHT = 424;

const TABLET_IMAGE_WIDTH = 428;
const TABLET_IMAGE_HEIGHT = 424;

const DESKTOP_IMAGE_WIDTH = 502;
const DESKTOP_IMAGE_HEIGHT = 480;

let cardCounter = 1;

class ProductCard extends HTMLElement {

    jsonData: JsonData | undefined;
    cardId = cardCounter++;
    quantity = 0;
    addToCartButton = document.createElement("button");
    quantityButton = document.createElement("div");

    constructor() {
        super();

        //initialize the addToCart Button
        this.addToCartButton.className = "dessert-card-button";
        const img = document.createElement("img");
        img.src = "./assets/images/icon-add-to-cart.svg";
        img.alt = "";
        img.width = 21;
        img.height = 20;
        this.addToCartButton.appendChild(img);
        this.addToCartButton.append("Add to Cart");

        //initialize the quantityButton
        this.quantityButton.className = "dessert-card-button";
        const decrementButton = document.createElement("button");
        const text = document.createElement("span");
        const incrementButton = document.createElement("button");
        const decrementImg = document.createElement("img");
        const incrementImg = document.createElement("img");

        
        decrementButton.insertAdjacentHTML("beforeend", '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2"><path fill="#fff" d="M0 .375h10v1.25H0V.375Z"/></svg>');
        incrementButton.insertAdjacentHTML("beforeend", '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>');

        decrementButton.className = "decrement-button";
        text.className = "quantity";
        incrementButton.className = "increment-button";

        this.quantityButton.appendChild(decrementButton);
        this.quantityButton.appendChild(text);
        this.quantityButton.appendChild(incrementButton);
    }

    connectedCallback() {

        let imgDesktop = "./assets/images/image-waffle-desktop.jpg";
        let imgTablet = "./assets/images/image-waffle-tablet.jpg";
        let imgMobile = "./assets/images/image-waffle-mobile.jpg";
        let name = "Waffle with Berries";
        let tag = "Waffle";
        let price = 6.50;

        if (this.jsonData != null && this.jsonData != undefined) {

            imgDesktop = this.jsonData.image.desktop;
            imgTablet = this.jsonData.image.tablet;
            imgMobile = this.jsonData.image.mobile;

            name = this.jsonData.name;
            tag = this.jsonData.category;
            price = this.jsonData.price;
        }

        this.innerHTML = `
        <article class="dessert-card" id=${this.cardId}>

				<div class="dessert-image-button">

                <picture>
                    <source srcset="${imgMobile}" media="(width <= ${MOBILE_WIDTH}px)" width="${MOBILE_IMAGE_WIDTH}" height="${MOBILE_IMAGE_HEIGHT}">
                    <source srcset="${imgTablet}" media="(width <= ${TABLET_WIDTH}px)" width="${TABLET_IMAGE_WIDTH}" height="${TABLET_IMAGE_HEIGHT}">
                    <img src="${imgDesktop}" alt="" width="${DESKTOP_IMAGE_WIDTH}" height="${DESKTOP_IMAGE_HEIGHT}">
                </picture>

				</div>

				<div class="dessert-card-info">
					<span class="tag">${tag}</span>

					<h2 class="dessert-name">${name}</h2>

					<span class="price">$${price.toFixed(2)}</span>
				</div>



		</article>`;

        document.querySelector(`[id = "${this.cardId}"] picture`)?.after(this.addToCartButton);

        this.querySelector(".dessert-card")?.addEventListener('addToCartEvent', (event: AddToCartEvent) => {
            if(event && event.quantity){
                this.quantity += event.quantity;
                this.renderButton();
            }
        })

    }

    addButtonDispatcher(element:HTMLElement){
        this.addToCartButton.addEventListener('click', () => {
            
            if(this.jsonData){
                element.dispatchEvent(new AddToCartEvent(this.jsonData, 1));
                this.quantity += 1;
                this.renderButton();
            }

        });

        this.quantityButton.querySelector('.decrement-button')?.addEventListener('click', () => {
            if(this.jsonData){
                element.dispatchEvent(new AddToCartEvent(this.jsonData, -1));
                this.quantity -= 1;
                const text = this.quantityButton.querySelector('.quantity');
                if(text != undefined){
                    text.textContent = `${this.quantity}`;
                }
                this.renderButton();
            }
        });

        this.quantityButton.querySelector('.increment-button')?.addEventListener('click', () => {
            if(this.jsonData){
                element.dispatchEvent(new AddToCartEvent(this.jsonData, 1));
                this.quantity += 1;
                const text = this.quantityButton.querySelector('.quantity');
                if(text != undefined){
                    text.textContent = `${this.quantity}`;
                }
                this.renderButton();
            }
        });

    }

    renderButton(){
        const button = document.querySelector(`[id = "${this.cardId}"] .dessert-card-button`);
        if(button?.isEqualNode(this.quantityButton) && this.quantity == 0){
            button.replaceWith(this.addToCartButton);
        }
        if(button?.isEqualNode(this.addToCartButton) && this.quantity >= 0){
            const text = this.quantityButton.querySelector(".quantity");
            if(text){
                text.textContent = `${this.quantity}`;
            }
            button.replaceWith(this.quantityButton);
        }
    }


}

/*
<button id="${this.buttonId}" class="dessert-card-button"> <img src="./assets/images/icon-add-to-cart.svg" alt=""
							width="21" height="20"> Add to Cart</button>
*/

export { ProductCard };
