


class AddToCartEvent extends Event{

    #data:JsonData | undefined = undefined;
    #quantity:number | undefined = undefined;

    constructor(data:JsonData, quantity:number){
        super("addToCartEvent");
        this.#data = data;
        this.#quantity = quantity;
    }

    get data(){
        return this.#data;
    }

    get quantity(){
        return this.#quantity;
    }
}

export { AddToCartEvent }