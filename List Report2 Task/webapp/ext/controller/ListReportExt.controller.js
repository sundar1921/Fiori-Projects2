sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        CustomButton: function(oEvent) {
            MessageToast.show("Custom handler invoked.");
        }
    };
});