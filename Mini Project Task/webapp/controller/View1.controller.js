sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], (Controller, JSONModel, MessageToast, MessageBox) => {
  "use strict";

  return Controller.extend("nttdata.zminiproject.controller.View1", {
    onInit() {
      var oModel = new JSONModel(sap.ui.require.toUrl("nttdata/zminiproject/model/data.json"));
      oModel.attachRequestCompleted(() => {
        oModel.setProperty("/editMode", false);
      });
      this.getView().setModel(oModel);


      var formatter = sap.ui.require("nttdata/zminiproject/model/formatter");
      this.getView().setModel(formatter, "formatter");
    },

    onDelete() {
      var oTable = this.byId("employeeTable");
      var aSelectedIndices = oTable.getSelectedIndices();
      var
        oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

      if (aSelectedIndices.length === 0) {
        MessageToast.show(oResourceBundle.getText("msgSelectToDelete"));
        return;
      }

      MessageBox.confirm(oResourceBundle.getText("msgConfirmDelete"), {
        onClose: (oAction) => {
          if (oAction === MessageBox.Action.OK) {
            var oModel = this.getView().getModel();
            let aData = oModel.getProperty("/employees");

            aSelectedIndices.sort((a, b) => b - a).forEach(index => {
              aData.splice(index, 1);
            });

            oModel.setProperty("/employees", aData);
            oTable.clearSelection();
            MessageToast.show(oResourceBundle.getText("msgDeleted"));
          }
        }
      });
    },

    onEdit() {
      var oModel = this.getView().getModel();
      var aData = oModel.getProperty("/employees");
      oModel.setProperty("/backupData", JSON.parse(JSON.stringify(aData)));
      oModel.setProperty("/editMode", true);
      oModel.refresh(true);
    },

    onCancel() {
      var oModel = this.getView().getModel();
      var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
      oModel.setProperty("/employees", oModel.getProperty("/backupData"));
      oModel.setProperty("/editMode", false);
      this.byId("employeeTable").getBinding("rows").refresh();
      MessageToast.show(oResourceBundle.getText("msgEditCancelled"));
    },

    onSave() {
      var oModel = this.getView().getModel();
      var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
      oModel.setProperty("/editMode", false);
      this.byId("employeeTable").getBinding("rows").refresh();
      MessageToast.show(oResourceBundle.getText("msgChangesSaved"));
    },

    onCreate() {
      this.getOwnerComponent().getRouter().navTo("Employee");
    }
  });
});
