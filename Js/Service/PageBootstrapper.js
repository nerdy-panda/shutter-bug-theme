import { default as ScrollListener } from "../Listener/WindowScroll.js";
import { NAV_SELECTOR, NAV_STICKY_CLASS, HAMBURGER_OPENER_SELECTOR, HAMBURGER_CLOSER_SELECTOR, HAMBURGER_MENU_SELECTOR, HAMBURGER_OPEN_CLASSNAME } from "../Const/App.js";
import Sticky from "../Component/Sticky.js";
import Dom from "./Dom.js";
import Hamburger from "./Hamburger.js";
class PageBootstrapper {
    constructor() {
        this.Dom = new Dom();
    }
    findStrictly(querySelector) {
        return this.Dom.findStrictly(querySelector);
    }
    boot() {
        this.bootStickyNav();
        this.bootHamburger();
        this.placeYearToFooter();
    }
    bootStickyNav() {
        const nav = this.findStrictly(NAV_SELECTOR);
        const sticky = new Sticky(nav, NAV_STICKY_CLASS);
        const scrollListener = new ScrollListener(sticky);
        window.addEventListener("scroll", scrollListener.handle);
    }
    bootHamburger() {
        const hamburgerMenu = this.findStrictly(HAMBURGER_MENU_SELECTOR);
        const opener = this.findStrictly(HAMBURGER_OPENER_SELECTOR);
        const closer = this.findStrictly(HAMBURGER_CLOSER_SELECTOR);
        const hamburger = new Hamburger(hamburgerMenu, HAMBURGER_OPEN_CLASSNAME, opener, closer);
    }
    placeYearToFooter() {
        const place = this.findStrictly("#year");
        const date = new Date();
        const year = date.getFullYear().toString();
        place.innerText = year;
    }
}
export default PageBootstrapper;
//# sourceMappingURL=PageBootstrapper.js.map