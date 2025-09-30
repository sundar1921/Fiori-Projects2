sap.ui.define(function() {
    return {
        QtyStatus: function (iNo) {
            if (iNo < 10) {
                return 'YES';
            } else {
                return 'NO';
            }
        },

        QtyStatusIcon: function (iNo) {
            if (iNo < 10) {
                return "sap-icon://accept" ;
            } else {
                return "sap-icon://alert" ;
            }
        },

        QtyStatusState: function (iNo) {
            if (iNo < 10) {
                return "Success";  // Green
            } else {
                return "Error";    // Red
            }
        },

        QtyStatusText: function(iNo) {
            if (iNo < 10) {
                return "YES";
            } else {
                return "NO";
            }
        }

    };
});