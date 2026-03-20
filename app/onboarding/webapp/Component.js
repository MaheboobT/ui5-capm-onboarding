sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/Device",
  "onboarding/app/model/models"
], function (UIComponent, Device, models) {
  "use strict";

  return UIComponent.extend("onboarding.app.Component", {

    metadata: { manifest: "json" },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);

      // Set models via factory — never inline
      this.setModel(models.createDeviceModel(), "device");
      this.setModel(models.createFormModel(),   "form");

      // Start router
      this.getRouter().initialize();
    },

    getContentDensityClass: function () {
      return Device.support.touch ? "sapUiSizeCozy" : "sapUiSizeCompact";
    }

  });
});
