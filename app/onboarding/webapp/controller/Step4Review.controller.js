sap.ui.define([
  "onboarding/app/controller/BaseController",
  "sap/m/MessageBox",
  "sap/m/MessageToast",
  "sap/ui/core/BusyIndicator"
], function (BaseController, MessageBox, MessageToast, BusyIndicator) {
  "use strict";

  return BaseController.extend("onboarding.app.controller.Step4Review", {

    onInit: function () {
      this.applyContentDensity();
    },

    onDeclarationChange: function (oEvent) {
      const bChecked = oEvent.getParameter("selected");
      this.byId("btnSubmit").setEnabled(bChecked);
      this.byId("btnFooterSubmit").setEnabled(bChecked);
    },

    onEditStep1: function () { this.navTo("RouteStep1"); },
    onEditStep2: function () { this.navTo("RouteStep2"); },
    onEditStep3: function () { this.navTo("RouteStep3"); },

    onSubmit: function () {
      const d = this.getFormData();

      if (!d.firstName || !d.firstName.trim() || !d.lastName || !d.lastName.trim()) {
        MessageBox.error(this.getText("errStep1")); return;
      }
      if (!d.email || !d.email.trim()) {
        MessageBox.error(this.getText("errStep2")); return;
      }
      if (!d.department || !d.jobRole || !d.jobRole.trim()) {
        MessageBox.error(this.getText("errStep3")); return;
      }

      BusyIndicator.show(0);

      const oController = this;

      fetch("/odata/v4/onboarding/Applicants", {
        method  : "POST",
        headers : { "Content-Type": "application/json" },
        body    : JSON.stringify({
          firstName      : d.firstName.trim(),
          lastName       : d.lastName.trim(),
          dateOfBirth    : d.dateOfBirth    || null,
          gender         : d.gender         || null,
          nationality    : d.nationality    || null,
          email          : d.email.trim(),
          phone          : d.phone          || null,
          addressLine1   : d.addressLine1   || null,
          city           : d.city           || null,
          state          : d.state          || null,
          pinCode        : d.pinCode        || null,
          department     : d.department,
          jobRole        : d.jobRole.trim(),
          startDate      : d.startDate      || null,
          employmentType : d.employmentType || null,
          reportingMgr   : d.reportingMgr   || null
        })
      })
      .then(function (res) {
        BusyIndicator.hide();
        if (!res.ok) {
          return res.text().then(function (txt) {
            throw new Error("HTTP " + res.status + ": " + txt);
          });
        }
        return res.json();
      })
      .then(function (result) {
        const sRef = (result.ID || "").substring(0, 8).toUpperCase();
        oController.byId("refStatus").setText(sRef);
        oController.byId("successDialog").open();
      })
      .catch(function (err) {
        BusyIndicator.hide();
        MessageBox.error("Error: " + err.message);
      });
    },

    onNewApplication: function () {
      this.byId("successDialog").close();

      this.getOwnerComponent().getModel("form").setData({
        firstName: "", lastName: "", dateOfBirth: "", gender: "", nationality: "",
        email: "", phone: "", addressLine1: "", city: "", state: "", pinCode: "",
        department: "", jobRole: "", startDate: "", employmentType: "", reportingMgr: "",
        currentStep: 1, totalSteps: 4
      });

      this.byId("chkDeclaration").setSelected(false);
      this.byId("btnSubmit").setEnabled(false);
      this.byId("btnFooterSubmit").setEnabled(false);

      MessageToast.show(this.getText("msgReset"));
      this.navTo("RouteStep1");
    }

  });
});