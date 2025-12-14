import { HtmlElementOrNull } from "../Type/Utility.js";

class Progress {
    protected progress : HTMLElement;
    protected filledQuerySelector : string ;
    protected filledModel : HTMLElement ;
    protected percentAttribute : string ;
    protected percent : string ;
    constructor(progress : HTMLElement , filledQuerySelector : string , percentAttribute : string ){
        this.progress = progress ; 
        this.filledQuerySelector = filledQuerySelector ; 
        this.percentAttribute = percentAttribute ;

        const filledModel:HtmlElementOrNull =this.progress.querySelector(this.filledQuerySelector) ;
        if(!filledModel)
            throw new Error(`${this.filledQuerySelector} is missing in the dom !!!`);

        const percent:string|null = filledModel.getAttribute(percentAttribute);

        if(!percent)
            throw new Error(`${this.percentAttribute} is missing in ${this.filledQuerySelector}`);

        this.filledModel = filledModel;
        this.percent  = percent ;
    }
    public fill():void {
        this.filledModel.style.width = this.percent+"%";
        
    }

}
export default Progress;