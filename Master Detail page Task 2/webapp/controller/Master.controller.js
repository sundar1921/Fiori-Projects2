sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("nttdata.zmasterdetailpage2.controller.View1", {
        onSelectionChange: function (oEvent) {
            const oSelected = oEvent.getParameter("listItem").getBindingContext();
            const sPath = oSelected.getPath();
            this.getOwnerComponent().getRouter().navTo("detail", {
              orderPath: window.encodeURIComponent(sPath)
            });
          }
          
    });
});