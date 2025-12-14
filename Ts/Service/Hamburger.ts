import {default as Contract} from "../Contract/Component/Hamburger.js";

class Hamburger implements Contract {
    protected menu : HTMLElement ;
    protected openClassName : string ;
    protected opener : HTMLElement ;
    protected closer : HTMLElement ;

    constructor(menu : HTMLElement , openClassName : string  , opener : HTMLElement , closer : HTMLElement){
        this.openClassName = openClassName;
        this.menu = menu ;
        this.opener = opener ;
        this.closer = closer ;

        this.bindEvents();
    }
    protected bindEvents():void {
        this.opener.addEventListener("click",this.openerClickListener);
        this.closer.addEventListener("click",this.closerClickListener);
    }
    open(): void {
        this.menu.classList.add(this.openClassName);
    }
    close(): void {
        this.menu.classList.remove(this.openClassName);
    }
    private openerClickListener = (event:MouseEvent):void => {
        this.open();
    }
    private closerClickListener = (event : MouseEvent):void => {
        this.close();
    }
}
export default Hamburger;