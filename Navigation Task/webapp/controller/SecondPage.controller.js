sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("nttdata.znavigation.controller.SecondPage", {
        onInit() {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute('SecondPage').attachPatternMatched(this.onRouteMatched,this);
        },
        onRouteMatched: function(oEvent){
            var data =  oEvent.getParameter('arguments').slogan;
            sap.m.MessageToast.show(data);
           
        }
    });
});