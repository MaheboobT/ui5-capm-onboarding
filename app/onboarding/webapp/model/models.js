sap.ui.define([
  "sap/ui/model/json/JSONModel",
  "sap/ui/Device"
], function (JSONModel, Device) {
  "use strict";

  return {

    createDeviceModel: function () {
      const oModel = new JSONModel(Device);
      oModel.setDefaultBindingMode("OneWay");
      return oModel;
    },

    createFormModel: function () {
      return new JSONModel({
        // Step 1 – Personal
        firstName   : "",
        lastName    : "",
        dateOfBirth : "",
        gender      : "",
        nationality : "",
        // Step 2 – Contact
        email        : "",
        phone        : "",
        addressLine1 : "",
        city         : "",
        state        : "",
        pinCode      : "",
        // Step 3 – Employment
        department     : "",
        jobRole        : "",
        startDate      : "",
        employmentType : "",
        reportingMgr   : "",
        // Wizard step progress bar
        currentStep : 1,
        totalSteps  : 4
      });
    }

  };
});
