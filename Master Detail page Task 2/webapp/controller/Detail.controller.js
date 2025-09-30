sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment"
  ], function (Controller, Fragment) {
    "use strict";
    return Controller.extend("nttdata.zmasterdetailpage2.controller.Detail", {
        onInit: function () {
            this.getOwnerComponent().getRouter().getRoute("detail").attachPatternMatched(this._onObjectMatched, this);
          },
          
          _onObjectMatched: function (oEvent) {
            const sPath = window.decodeURIComponent(oEvent.getParameter("arguments").orderPath);
            this.getView().bindElement({ path: sPath });
          },
          
          onItemPress: function (oEvent) {
            const oCtx = oEvent.getSource().getBindingContext();
            const sPath = oCtx.getPath();
            this.getOwnerComponent().getRouter().navTo("form", {
              itemPath: window.encodeURIComponent(sPath)
            });
          }
          
      
    });
  });
  