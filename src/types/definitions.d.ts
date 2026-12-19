import { AddToCartEvent } from "../utils/events.js";

declare global {
    interface ElementEventMap {
        addToCartEvent: AddToCartEvent;
    }
}

export {};