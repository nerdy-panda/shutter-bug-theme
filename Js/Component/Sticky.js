class Sticky {
    constructor(element, stickyClassName) {
        this.element = element;
        this.stickyClassName = stickyClassName;
    }
    sticky() {
        this.element.classList.add(this.stickyClassName);
    }
    unsticky() {
        this.element.classList.remove(this.stickyClassName);
    }
    stickyPosition() {
        const offsetHeight = this.element.offsetHeight;
        const offsetTop = this.element.offsetTop;
        const result = offsetHeight + offsetTop;
        return result;
    }
    canBeSticky() {
        return window.scrollY >= this.stickyPosition();
    }
}
export default Sticky;
//# sourceMappingURL=Sticky.js.map