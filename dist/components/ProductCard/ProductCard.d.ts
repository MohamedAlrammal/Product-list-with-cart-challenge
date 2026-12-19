declare class ProductCard extends HTMLElement {
    jsonData: JsonData | undefined;
    cardId: number;
    quantity: number;
    addToCartButton: HTMLButtonElement;
    quantityButton: HTMLDivElement;
    constructor();
    connectedCallback(): void;
    addButtonDispatcher(element: HTMLElement): void;
    renderButton(): void;
}
export { ProductCard };
//# sourceMappingURL=ProductCard.d.ts.map