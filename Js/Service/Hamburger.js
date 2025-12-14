class Hamburger {
    constructor(menu, openClassName, opener, closer) {
        this.openerClickListener = (event) => {
            this.open();
        };
        this.closerClickListener = (event) => {
            this.close();
        };
        this.openClassName = openClassName;
        this.menu = menu;
        this.opener = opener;
        this.closer = closer;
        this.bindEvents();
    }
    bindEvents() {
        this.opener.addEventListener("click", this.openerClickListener);
        this.closer.addEventListener("click", this.closerClickListener);
    }
    open() {
        this.menu.classList.add(this.openClassName);
    }
    close() {
        this.menu.classList.remove(this.openClassName);
    }
}
export default Hamburger;
//# sourceMappingURL=Hamburger.js.map