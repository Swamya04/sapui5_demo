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

        onRefresh: function (){
            this.byId("productList").getBinding("items").refresh();
            MessageToast.show("Product list refreshed");
        },

        onSearch: function (oEvent) {
            var sQuery = oEvent.getParameter("query");
            var aFilters = [];

            if (sQuery) {
                aFilters.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
            }

            var oList = this.byId("productList");
            var oBinding = oList.getBinding("items");
            oBinding.filter(aFilters);
        }
    });
});