  sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/ui/core/Fragment"
  ], function (Controller, Filter, FilterOperator, ODataModel, Fragment) {
    "use strict";

    return Controller.extend("nttdata.zmasterdetailpage.controller.View1", {
      onInit: function () {
        const oModel = new ODataModel("https://services.odata.org/V2/Northwind/Northwind.svc/");
        const oView = this.getView();

        oModel.attachMetadataLoaded(() => {
          oView.setModel(oModel);
        });

        const i18nModel = new sap.ui.model.resource.ResourceModel({
          bundleName: "nttdata.zmasterdetailpage.i18n.i18n"
        });
        oView.setModel(i18nModel, "i18n");

        // Load Fragments
        Fragment.load({
          id: oView.getId(),
          name: "nttdata.zmasterdetailpage.fragments.OrderTable",
          type: "XML"
        }).then(oFragment => {
          oView.byId("orderDetail").addContent(oFragment);
        });

        Fragment.load({
          id: oView.getId(),
          name: "nttdata.zmasterdetailpage.fragments.ProductForm",
          type: "XML"
        }).then(oFragment => {
          oView.byId("productDetail").addContent(oFragment);
        });
      },

      onListPress: function (oEvent) {
        const oContext = oEvent.getParameter("listItem").getBindingContext();
        const orderId = oContext.getProperty("OrderID");

        const oTable = this.byId("orderTable");
        const oBinding = oTable.getBinding("items");
        const oFilter = new Filter("OrderID", FilterOperator.EQ, orderId);
        oBinding.filter([oFilter]);

        // Navigate to detail using page ID string
        this.byId("SPCO").toDetail("orderDetail");
      },

      onRowPress: function (oEvent) {
        const oContext = oEvent.getSource().getBindingContext();
        if (!oContext) return;
      
        const productId = oContext.getProperty("ProductID");
        const productPath = `/Products(${productId})`;
      
        const oView = this.getView();
      
        // Use Fragment.byId to get the productForm inside the Fragment
        const oProductForm = Fragment.byId(oView.getId(), "productForm");
      
        if (oProductForm) {
          oProductForm.bindElement({ path: productPath });
        }
      
        // Now navigate to the product detail
        this.byId("SPCO").toDetail("productDetail");
      },
      

      onNavBack: function () {
        this.byId("SPCO").toMaster("master");
      },

      onBackToOrders: function () {
        this.byId("SPCO").toDetail("orderDetail");
      }
    });
  });
