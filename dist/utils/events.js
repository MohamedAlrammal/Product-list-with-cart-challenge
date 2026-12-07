class AddToCartEvent extends Event {
    #data = undefined;
    #quantity = undefined;
    constructor(data, quantity) {
        super("addToCartEvent");
        this.#data = data;
        this.#quantity = quantity;
    }
    get data() {
        return this.#data;
    }
    get quantity() {
        return this.#quantity;
    }
}
export { AddToCartEvent };
//# sourceMappingURL=events.js.map