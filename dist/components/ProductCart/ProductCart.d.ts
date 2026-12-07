declare class ProductCart extends HTMLElement {
    products: {
        name: string;
        price: number;
        qty: number;
    }[];
    constructor();
    connectedCallback(): void;
}
export { ProductCart };
//# sourceMappingURL=ProductCart.d.ts.map