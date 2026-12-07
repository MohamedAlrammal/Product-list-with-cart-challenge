declare class AddToCartEvent extends Event {
    #private;
    constructor(data: JsonData, quantity: number);
    get data(): JsonData | undefined;
    get quantity(): number | undefined;
}
export { AddToCartEvent };
//# sourceMappingURL=events.d.ts.map