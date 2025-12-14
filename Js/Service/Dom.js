class Dom {
    findStrictly(querySelector) {
        const element = window.document.querySelector(querySelector);
        if (!element)
            throw new Error(`${querySelector} is missing in dom !!!`);
        return element;
    }
}
export default Dom;
//# sourceMappingURL=Dom.js.map