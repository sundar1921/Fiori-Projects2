sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "nttdata/zsmarttable/formatter/formatter",
    "sap/ui/model/json/JSONModel"

], (Controller, formatter, JSONModel) => {
    "use strict";

    return Controller.extend("nttdata.zsmarttable.controller.View1", {
        formatter: formatter,
        onInit() {
            const oView = this.getView();
            oView.setModel(new JSONModel(), "viewModel");
            
        }
    });
});