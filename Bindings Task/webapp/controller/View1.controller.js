sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("nttdata.zbindings.controller.View1", {
        onInit() {

            var oData={
                employee: {
                    name: "sundar",
                    age: 23,
                    salary:21000
                },
                employees: [
                    { name: "John Doe", role: "Developer" },
                    { name: "Jane Smith", role: "Designer" },
                    { name: "Mark Lee", role: "Tester" }
                  ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },
        formatNameAge: function (name, age) {
            return name + " (" + age + " yrs)";
          }
    });
});