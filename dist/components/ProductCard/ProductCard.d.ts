declare class ProductCard extends HTMLElement {
    jsonData: JsonData | undefined;
    buttonId: number;
    constructor();
    connectedCallback(): void;
    addButtonDispatcher(element: HTMLElement): void;
}
export { ProductCard };
//# sourceMappingURL=ProductCard.d.ts.map