sap.ui.define([], function () {
  "use strict";

  return {
    tableMode: function (bEditMode) {
      return bEditMode ? "None" : "MultiToggle";
    }
  };
});