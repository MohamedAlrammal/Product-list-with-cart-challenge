type Product = {
    name: string;
    price: number;
    qty: number;
};
declare class ProductCart extends HTMLElement {
    products: Product[];
    constructor();
    connectedCallback(): void;
    render(): void;
    cancelEvent(product: Product, button: HTMLButtonElement): void;
}
export { ProductCart };
//# sourceMappingURL=ProductCart.d.ts.map