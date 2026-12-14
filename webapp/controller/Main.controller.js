sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter",
    "../model/formatter"

], function (MessageToast, Controller, Filter, FilterOperator, Sorter, formatter) {
    "use strict";

    return Controller.extend("com.sapui5.ui5learning.controller.Main", {
        formatter: formatter,
        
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

        onQuickFilter: function () {
            this._applyFilters();
        },

        onSortStock: function () {
            this._bSortDesc = !this._bSortDesc;
            var oSorter = new Sorter("UnitsInStock", this._bSortDesc);
            this.byId("productList").getBinding("items").sort(oSorter);
            MessageToast.show(this._bSortDesc ? "Sorted: Highest Stock first" : "Sorted: Lowest Stock first");
        },



        _applyFilters: function () {
            var sQuery = this.byId("searchField").getValue();
            var sTabKey = this.byId("stockTabBar").getSelectedKey();
            var sCategoryId = this.byId("categorySelect").getSelectedKey();
            var aFilters = [];

            if (sQuery) {
                aFilters.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
            }
            if (sCategoryId) {
                aFilters.push(new Filter("CategoryID", FilterOperator.EQ, sCategoryId));
            }
                        if (sTabKey === "low") {
                aFilters.push(new Filter("UnitsInStock", FilterOperator.BT, 1, 10));
            } else if (sTabKey === "out") {
                aFilters.push(new Filter("UnitsInStock", FilterOperator.EQ, 0));
            }

            this.byId("productList").getBinding("items").filter(aFilters);

        }
    });
});