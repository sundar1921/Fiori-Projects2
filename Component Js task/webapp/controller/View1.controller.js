sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("nttdata.zcomponentjstask.controller.View1", {
        onNavigate: function () {
            this.getOwnerComponent().getRouter().navTo("View2");
        }
    });
});
