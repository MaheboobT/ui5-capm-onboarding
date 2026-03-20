sap.ui.define([
  "onboarding/app/controller/BaseController",
  "sap/m/MessageBox"
], function (BaseController, MessageBox) {
  "use strict";

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return BaseController.extend("onboarding.app.controller.Step2Contact", {

    onInit: function () {
      this.applyContentDensity();
    },

    /**
     * Live validation feedback on Email field.
     */
    onEmailChange: function () {
      const sEmail = this.byId("inputEmail").getValue().trim();
      const oInput = this.byId("inputEmail");

      if (!sEmail) {
        oInput.setValueState("None");
      } else if (EMAIL_REGEX.test(sEmail)) {
        oInput.setValueState("Success");
        oInput.setValueStateText("");
      } else {
        oInput.setValueState("Error");
        oInput.setValueStateText(this.getText("errInvalidEmail"));
      }
    },

    /**
     * Validates Step 2 and navigates to Step 3.
     * Rule: Email is mandatory and must be a valid format.
     */
    onNext: function () {
      const d = this.getFormData();
      const sEmail = (d.email || "").trim();

      if (!sEmail) {
        this.byId("inputEmail").setValueState("Error");
        this.byId("inputEmail").setValueStateText(this.getText("errEmailRequired"));
        MessageBox.error(this.getText("errStep2"));
        return;
      }

      if (!EMAIL_REGEX.test(sEmail)) {
        this.byId("inputEmail").setValueState("Error");
        this.byId("inputEmail").setValueStateText(this.getText("errInvalidEmail"));
        MessageBox.error(this.getText("errStep2"));
        return;
      }

      this.byId("inputEmail").setValueState("None");

      // Navigate to Step 3
      this.navTo("RouteStep3");
    }

  });
});
