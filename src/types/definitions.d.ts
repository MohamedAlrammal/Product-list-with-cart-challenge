import { AddToCartEvent } from "../utils/events.js";

declare global {
    interface HTMLElementEventMap {
        addToCartEvent: AddToCartEvent;
    }
}

export {};