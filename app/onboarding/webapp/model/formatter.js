sap.ui.define([], function () {
  "use strict";

  return {

    stepIndicatorText: function (iCurrent, iTotal) {
      return "Step " + iCurrent + " of " + iTotal;
    },

    emailValueState: function (sEmail) {
      if (!sEmail || sEmail.trim() === "") return "None";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail.trim()) ? "Success" : "Error";
    },

    emailValueStateText: function (sEmail) {
      if (!sEmail || sEmail.trim() === "") return "";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail.trim())
        ? "" : "Please enter a valid email address.";
    },

    statusState: function (sStatus) {
      const map = { Submitted: "Information", Approved: "Success", Rejected: "Error" };
      return map[sStatus] || "None";
    }

  };
});
