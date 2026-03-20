sap.ui.define([
  "onboarding/app/controller/BaseController",
  "sap/m/MessageBox"
], function (BaseController, MessageBox) {
  "use strict";

  return BaseController.extend("onboarding.app.controller.Step1Personal", {

    onInit: function () {
      this.applyContentDensity();
    },

    /**
     * Validates Step 1 fields and navigates to Step 2.
     * Rule: First Name and Last Name are mandatory.
     */
    onNext: function () {
      const d = this.getFormData();

      if (!d.firstName || !d.firstName.trim()) {
        this.byId("inputFirstName").setValueState("Error");
        this.byId("inputFirstName").setValueStateText(this.getText("errFirstName"));
        MessageBox.error(this.getText("errStep1"));
        return;
      }

      if (!d.lastName || !d.lastName.trim()) {
        this.byId("inputLastName").setValueState("Error");
        this.byId("inputLastName").setValueStateText(this.getText("errLastName"));
        MessageBox.error(this.getText("errStep1"));
        return;
      }

      // Clear any error states
      this.byId("inputFirstName").setValueState("None");
      this.byId("inputLastName").setValueState("None");

      // Navigate to Step 2
      this.navTo("RouteStep2");
    }

  });
});
