sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], (UIComponent, JSONModel, ResourceModel) => {
    "use strict";

    return UIComponent.extend("nttdata.zcomponentjstask.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            var oData = {
                items: [
                    { name: "Item A", quantity: 2 },
                    { name: "Item B", quantity: 7 }
                ]
            };
            var oModel = new JSONModel(oData);
            this.setModel(oModel);

            var i18nModel = new ResourceModel({
                bundleName: "nttdata.zcomponentjstask.i18n.i18n"
            });
            this.setModel(i18nModel, "i18n");

            this.getRouter().initialize();
        }
    });
});
