class Progress {
    constructor(progress, filledQuerySelector, percentAttribute) {
        this.progress = progress;
        this.filledQuerySelector = filledQuerySelector;
        this.percentAttribute = percentAttribute;
        const filledModel = this.progress.querySelector(this.filledQuerySelector);
        if (!filledModel)
            throw new Error(`${this.filledQuerySelector} is missing in the dom !!!`);
        const percent = filledModel.getAttribute(percentAttribute);
        if (!percent)
            throw new Error(`${this.percentAttribute} is missing in ${this.filledQuerySelector}`);
        this.filledModel = filledModel;
        this.percent = percent;
    }
    fill() {
        this.filledModel.style.width = this.percent + "%";
    }
}
export default Progress;
//# sourceMappingURL=FilledProgress.js.map