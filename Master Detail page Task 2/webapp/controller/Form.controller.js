sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("nttdata.zmasterdetailpage2.controller.View1", {
        onInit: function () {
            this.getOwnerComponent().getRouter().getRoute("form").attachPatternMatched(this._onMatched, this);
          },
          
          _onMatched: function (oEvent) {
            const sPath = window.decodeURIComponent(oEvent.getParameter("arguments").itemPath);
            this.getView().bindElement({ path: sPath });
          }
          
          
    });
});