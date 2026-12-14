sap.ui.define([], function () {
    "use strict";

    return {
        stockText: function (iStock) {
            if (iStock > 10) {
                return "In Stock (" + iStock + ")";
            }
            if (iStock > 0) {
                return "Low Stock (" + iStock + ")";
            }
            if (iStock === 0) {
                return "Out of Stock";
            }

        },

        stockState: function (iStock) {
            if (iStock > 10) {
                return "Success";
            }
            if (iStock > 0) {
                return "Warning";
            }
            if (iStock === 0) {
                return "Error";
            }
        }
}
});