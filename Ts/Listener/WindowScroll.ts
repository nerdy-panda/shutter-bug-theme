import {default as Contract} from "../Contract/Listener/WindowScroll.js";
import {default as StickyContract} from "../Contract/Component/Sticky.js";

class WindowScroll implements Contract {
    protected sticky :StickyContract ;

    constructor(sticky:StickyContract){
        this.sticky = sticky ;
    }
    private stick():void {
        this.sticky.sticky();
    }
    private unstick():void {
        this.sticky.unsticky();
    }
    handle = (event : Event ):void => {
        const canBeSticky:boolean = this.sticky.canBeSticky();
        if(canBeSticky)
            this.stick();
        else 
            this.unstick();
    }
}
export default WindowScroll;