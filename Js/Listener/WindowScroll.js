class WindowScroll {
    constructor(sticky) {
        this.handle = (event) => {
            const canBeSticky = this.sticky.canBeSticky();
            if (canBeSticky)
                this.stick();
            else
                this.unstick();
        };
        this.sticky = sticky;
    }
    stick() {
        this.sticky.sticky();
    }
    unstick() {
        this.sticky.unsticky();
    }
}
export default WindowScroll;
//# sourceMappingURL=WindowScroll.js.map