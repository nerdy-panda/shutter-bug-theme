import {default as Contract} from "../Contract/Component/Sticky.js";
class Sticky implements Contract {
    protected element : HTMLElement ;
    protected stickyClassName : string ;
    constructor(element : HTMLElement , stickyClassName : string ){
        this.element = element ; 
        this.stickyClassName = stickyClassName ;
    }
    sticky():void {
        this.element.classList.add(this.stickyClassName);
    }
    unsticky():void {
        this.element.classList.remove(this.stickyClassName);
    }
    stickyPosition(): number {
        const offsetHeight : number = this.element.offsetHeight ;
        const offsetTop : number = this.element.offsetTop  ;
        const result :number =  offsetHeight + offsetTop ;
        return result;
    }
    canBeSticky(): boolean {
        return window.scrollY >= this.stickyPosition();
    }
}
export default Sticky ;