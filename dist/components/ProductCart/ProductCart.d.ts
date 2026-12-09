declare class ProductCart extends HTMLElement {
    products: {
        name: string;
        price: number;
        qty: number;
    }[];
    constructor();
    connectedCallback(): void;
    render(): void;
    cancelEvent(event: Event): void;
}
export { ProductCart };
//# sourceMappingURL=ProductCart.d.ts.map