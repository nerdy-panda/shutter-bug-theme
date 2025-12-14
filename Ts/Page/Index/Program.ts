import {default as PageBootstrapperContract } from "../../Contract/Service/PageBootstraper.js";
import PageBootstrapper from "../../Service/PageBootstrapper.js";
import { SKILL_PROGRESS_FILLED_QUERY_SELECTOR, SKILL_PROGRESS_PERCENT_ATTRIBUTE, SKILL_PROGRESS_QUERY_SELECTOR } from "../../Const/App.js";
import Progress from "../../Component/Progress.js";


class Program {
    public static run():void {
        const bootstrapper:PageBootstrapperContract = new PageBootstrapper();

        bootstrapper.boot();
        this.skillsProgressesBootstrap();
    }
    private static skillsProgressesBootstrap():void {
        let progresses : NodeListOf<HTMLElement>;

        progresses =  window.document.body.querySelectorAll(SKILL_PROGRESS_QUERY_SELECTOR);
        for (const progress of progresses) {
            const progressWidget :Progress = new Progress(
                progress ,
                SKILL_PROGRESS_FILLED_QUERY_SELECTOR ,
                SKILL_PROGRESS_PERCENT_ATTRIBUTE
            );
            progressWidget.fill();
        }
    }
}
export default Program;