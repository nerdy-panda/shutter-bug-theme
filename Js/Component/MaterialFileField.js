import { fileListToString } from "../Helper/Utilities.js";
class MaterialFileField {
    constructor(element, result, clearElement) {
        this.element = null;
        this.result = null;
        this.resultDefaultText = null;
        this.clearElement = null;
        this.elementChangeListener = (event) => {
            const fileList = this.element.files;
            const fileListLength = fileList.length >= 1;
            if (fileListLength)
                this.showClearElement();
            else
                this.hideClearElement();
            const fileListString = fileListToString(fileList);
            this.result.innerText = fileListString;
        };
        this.clearElementClickListener = () => {
            this.clearFiles();
            this.resultResetText();
            this.hideClearElement();
        };
        this.element = element;
        this.result = result;
        this.resultDefaultText = result.innerText;
        this.clearElement = clearElement;
        this.element.addEventListener("change", this.elementChangeListener);
        this.clearElement.addEventListener("click", this.clearElementClickListener);
    }
    showClearElement() {
        this.clearElement.style.display = "inline-block";
    }
    hideClearElement() {
        this.clearElement.style.display = "none";
    }
    resultResetText() {
        this.result.innerText = this.resultDefaultText;
    }
    clearFiles() {
        this.element.value = "";
    }
}
export default MaterialFileField;
//# sourceMappingURL=MaterialFileField.js.map