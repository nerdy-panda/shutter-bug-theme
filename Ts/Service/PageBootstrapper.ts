import {default as Contract} from "../Contract/Service/PageBootstraper.js";
import {default as ScrollListenerContract } from "../Contract/Listener/WindowScroll.js";
import {default as ScrollListener } from "../Listener/WindowScroll.js";
import { NAV_SELECTOR, NAV_STICKY_CLASS , HAMBURGER_OPENER_SELECTOR, HAMBURGER_CLOSER_SELECTOR, HAMBURGER_MENU_SELECTOR, HAMBURGER_OPEN_CLASSNAME } from "../Const/App.js";
import {default as StickyContract} from "../Contract/Component/Sticky.js";
import Sticky from "../Component/Sticky.js";
import {default as DomContract} from "../Contract/Service/Dom.js";
import Dom from "./Dom.js";
import {default as HamburgerContract} from "../Contract/Component/Hamburger.js";
import Hamburger from "./Hamburger.js";
import { HtmlElementOrNull } from "../Type/Utility.js";

class PageBootstrapper implements Contract {
    protected Dom : DomContract;
    constructor(){
        this.Dom = new Dom();
    }
    protected findStrictly(querySelector : string ):HTMLElement|never{
        return this.Dom.findStrictly(querySelector);
    }
    boot(): void|never {
        this.bootStickyNav();
        this.bootHamburger();
        this.placeYearToFooter();
    }
    protected bootStickyNav():void {
        const nav : HTMLElement = this.findStrictly(NAV_SELECTOR); 

        const sticky : StickyContract = new Sticky(nav,NAV_STICKY_CLASS);
        const scrollListener :ScrollListenerContract = new ScrollListener(sticky);
        window.addEventListener("scroll",scrollListener.handle);
    }
    private bootHamburger():void {
        const hamburgerMenu : HTMLElement = this.findStrictly(HAMBURGER_MENU_SELECTOR);
        const opener : HTMLElement = this.findStrictly(HAMBURGER_OPENER_SELECTOR);
        const closer : HTMLElement = this.findStrictly(HAMBURGER_CLOSER_SELECTOR);
        
        const hamburger : HamburgerContract = new Hamburger(hamburgerMenu,HAMBURGER_OPEN_CLASSNAME,opener,closer);
    }
    private placeYearToFooter():void {
        const place : HtmlElementOrNull = this.findStrictly("#year");
        const date : Date = new Date();
        const year :string = date.getFullYear().toString();
        place.innerText = year ;
    }

}
export default PageBootstrapper;