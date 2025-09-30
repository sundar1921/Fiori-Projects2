sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("nttdata.znavigation.controller.FirstPage", {
        onInit() {
        },
        handleNavigation: function () {
            // this.getOwnerComponent().getRouter().navTo("SecondPage");
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("SecondPage",{
                slogan:"EESALA CUP NAMDHE"
            });
          }
    });
});