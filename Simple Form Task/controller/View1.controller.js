sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    
], (Controller , JSONModel ) => {
    "use strict";

    return Controller.extend("nttdata.zsimpleform.controller.View1", {
        onInit() {
            var oModel = new JSONModel({
                tableData: [
                    {
                        firstName: "Virat",
                        lastName: "Kohli",
                        email: "Viratkohli@gmail.com",
                        phone: "9755335368",
                        city: "London"
                    },
                    {
                        firstName: "Pawan Kalyan",
                        lastName: "Kinodela",
                        email: "Pawankalyan@gmail.com",
                        phone: "9876543210",
                        city: "Pithapuram"
                    }
                ]
            });
            this.getView().setModel(oModel);
        },
       
        onSubmit: function () {
            var oView = this.getView();
            var oModel = oView.getModel();
            var oData = oModel.getProperty("/tableData") || [];

            var newEntry = {
                firstName: oView.byId("firstName").getValue(),
                lastName: oView.byId("lastName").getValue(),
                email: oView.byId("email").getValue(),
                phone: oView.byId("phone").getValue(),
                city: oView.byId("city").getValue()
            };

            oData.push(newEntry);
            oModel.setProperty("/tableData", oData);

            ["firstName", "lastName", "email", "phone", "city"].forEach(function (id) {
                oView.byId(id).setValue("");
            });
        }
        

    });
});