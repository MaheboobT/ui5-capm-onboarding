sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/routing/History",
  "sap/ui/core/UIComponent"
], function (Controller, History, UIComponent) {
  "use strict";

  return Controller.extend("onboarding.app.controller.BaseController", {

    // ── Router ────────────────────────────────────────────────────────────
    getRouter: function () {
      return UIComponent.getRouterFor(this);
    },

    navTo: function (sRoute, oParams) {
      this.getRouter().navTo(sRoute, oParams);
    },

    onNavBack: function () {
      const sPrev = History.getInstance().getPreviousHash();
      if (sPrev !== undefined) {
        window.history.go(-1);
      } else {
        this.navTo("RouteStep1");
      }
    },

    // ── Models ────────────────────────────────────────────────────────────
    getModel: function (sName) {
      return this.getView().getModel(sName);
    },

    setModel: function (oModel, sName) {
      return this.getView().setModel(oModel, sName);
    },

    getFormData: function () {
      return this.getOwnerComponent().getModel("form").getData();
    },

    setFormProperty: function (sPath, vValue) {
      this.getOwnerComponent().getModel("form").setProperty(sPath, vValue);
    },

    // ── i18n ──────────────────────────────────────────────────────────────
    getResourceBundle: function () {
      return this.getOwnerComponent().getModel("i18n").getResourceBundle();
    },

    getText: function (sKey, aArgs) {
      return this.getResourceBundle().getText(sKey, aArgs);
    },

    // ── Helpers ───────────────────────────────────────────────────────────
    applyContentDensity: function () {
      this.getView().addStyleClass(
        this.getOwnerComponent().getContentDensityClass()
      );
    }

  });
});
