sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("nttdata.zminiproject.controller.Employee", {
    onSubmit: function () {
      var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
      MessageToast.show(oResourceBundle.getText("msgSubmitSuccess"));
    },

    onCancel: function () {
      this.getOwnerComponent().getRouter().navTo("View1");
    }
  });
});
