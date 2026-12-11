sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageBox"
], function (Controller, History, MessageBox) {
    "use strict";

    return Controller.extend("com.sapui5.ui5learning.controller.Detail", {
        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteDetail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sProductId = oEvent.getParameter("arguments").productId;
            this.getView().bindElement({
                path: "/Products(" + sProductId + ")",
                parameters: {
                    expand: "Supplier,Category"
                }
            });
        },

        onNavBack: function () {
            var sPreviousHash = History.getInstance().getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteMain", {}, true);
            }
        },

        onReorder: function () {
            var sProduct = this.getView().getBindingContext().getProperty("ProductName");
            var sSupplier = this.getView().getBindingContext().getProperty("Supplier/CompanyName");
            MessageBox.confirm("Send reorder request for " + sProduct + " to " + sSupplier + "?", {
                title: "Confirm Reorder",
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        MessageBox.success("Reorder request sent to " + sSupplier + "!");
                    }
                }
            });
        }
    });
});