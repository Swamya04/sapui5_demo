sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (MessageToast, Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("com.sapui5.ui5learning.controller.Main", {
        onInit: function () {
        },

        onRefresh: function () {
            this.byId("productList").getBinding("items").refresh();
            MessageToast.show("Product list refreshed");
        },

        onSearch: function () {
            this._applyFilters();
        },

                onProductPress: function (oEvent) {
            var oItem = oEvent.getSource();
            var sProductId = oItem.getBindingContext().getProperty("ProductID");
            this.getOwnerComponent().getRouter().navTo("RouteDetail", {
                productId: sProductId
            });
        },

        onCategoryChange: function () {
            this._applyFilters();
        },

        _applyFilters: function () {
            var sQuery = this.byId("searchField").getValue();
            var sCategoryId = this.byId("categorySelect").getSelectedKey();
            var aFilters = [];

            if (sQuery) {
                aFilters.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
            }
            if (sCategoryId) {
                aFilters.push(new Filter("CategoryID", FilterOperator.EQ, sCategoryId));
            }

            this.byId("productList").getBinding("items").filter(aFilters);
        
        }
    });
});