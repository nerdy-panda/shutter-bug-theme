import {default as Contract} from "../Contract/Service/Dom.js";
import { HtmlElementOrNull } from "../Type/Utility.js";

class Dom implements Contract {
    findStrictly(querySelector: string): never | HTMLElement {
        const element : HtmlElementOrNull = window.document.querySelector(querySelector);
        if(!element)
            throw new Error(`${querySelector} is missing in dom !!!`);
        return element;
    }
}
export default Dom;