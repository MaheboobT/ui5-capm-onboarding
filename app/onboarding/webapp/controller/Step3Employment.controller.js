sap.ui.define([
  "onboarding/app/controller/BaseController",
  "sap/m/MessageBox"
], function (BaseController, MessageBox) {
  "use strict";

  return BaseController.extend("onboarding.app.controller.Step3Employment", {

    onInit: function () {
      this.applyContentDensity();
    },

    /**
     * Validates Step 3 and navigates to Step 4 (Review).
     * Rule: Department and Job Role are mandatory.
     */
    onNext: function () {
      const d = this.getFormData();

      if (!d.department) {
        MessageBox.error(this.getText("errDeptRequired"));
        return;
      }

      if (!d.jobRole || !d.jobRole.trim()) {
        this.byId("inputJobRole").setValueState("Error");
        this.byId("inputJobRole").setValueStateText(this.getText("errJobRoleRequired"));
        MessageBox.error(this.getText("errStep3"));
        return;
      }

      this.byId("inputJobRole").setValueState("None");

      // Navigate to Step 4 Review
      this.navTo("RouteStep4");
    }

  });
});
