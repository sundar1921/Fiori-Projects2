sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("nttdata.zsmartcontrols.controller.View1", {
        onInit() {  
            this.getView().bindElement("/Products(1)")
        },
        
    onSave: function () {
        var oModel = this.getView().getModel();
        if (oModel.hasPendingChanges()) {
          oModel.submitChanges({
            success: function () {
              MessageToast.show("Changes saved successfully!");
            },
            error: function () {
              MessageToast.show("Error while saving changes.");
            }
          });
        }
         else {
            MessageToast.show("No changes to save.");
          }
        }
  
            
    });
});




        //     this.getView().bindElement({
        //         path: "/Products(1)"
        //     });
        // },
        // onSave: function () {
        //     var oModel = this.getView().getModel();
        //     if (oModel.hasPendingChanges()) {
        //       oModel.submitChanges({
        //         success: function () {
        //           sap.m.MessageToast.show("Changes saved successfully!");
        //         },
        //         error: function () {
        //           sap.m.MessageToast.show("Error saving changes.");
        //         }
        //       });
        //     } else {
        //         sap.m.MessageToast.show("No changes to save.");
        //       }

