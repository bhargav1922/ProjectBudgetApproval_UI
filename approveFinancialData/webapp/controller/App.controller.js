sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/m/Dialog",
    "sap/m/library",
    "sap/m/Button",
    "sap/m/Label",
    "sap/m/TextArea",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",

],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, MessageToast, JSONModel, Dialog, library, Button,
        Label, TextArea, Filter, FilterOperator) {
        "use strict";

        var DialogType = library.DialogType;
        var ButtonType = library.ButtonType;
        var originalModel = new JSONModel();
        return Controller.extend("com.budget.approveFinancialData.controller.App", {
            onInit: function () {


                // var originalModelData = this.byId("metadataTable").getModel().oData;
                // var originalModelArrayData = JSON.parse(JSON.stringify(originalModelData));
                // originalModel.setData(originalModelArrayData);

                // originalModel = this.byId("metadataTable").getModel();
                var oComponentData = this.getOwnerComponent && this.getOwnerComponent().getComponentData && this.getOwnerComponent().getComponentData();
                this.startupParameters = (oComponentData && oComponentData.startupParameters) ? oComponentData.startupParameters : {};

                var oTable = this.getView().byId("metadataTable");
                if (oTable && oTable.getModel()) {
                    var originalModelData = oTable.getModel().getData();
                    originalModel.setData(JSON.parse(JSON.stringify(originalModelData)));
                } else {
                    this.getView().addEventDelegate({
                        onAfterShow: function () {
                            var oTbl = this.getView().byId("metadataTable");
                            if (oTbl && oTbl.getModel()) {
                                var originalModelData2 = oTbl.getModel().getData();
                                originalModel.setData(JSON.parse(JSON.stringify(originalModelData2)));
                            }
                        }.bind(this)
                    }, this);
                }

            },
            formatAvailableToObjectState: function (bAvailable) {
                var status = "Error";
                if (bAvailable == "Approve") {
                    status = "Success";
                }
                // console.log("status" + status);
                return status;
            },
            setRejectStatusForItems: function (reason) {
                var aIndices = this.byId("metadataTable").getSelectedItems();

                for (var i = 0; i < aIndices.length; i++) {

                    aIndices[i]._getBindingContext().getObject().ItemStatus = "Reject";
                    aIndices[i]._getBindingContext().getObject().ItemComments = reason;

                }
                MessageToast.show("Reject Status Updated");

                this.updateMetadataTable();
            },
            setApproveStatusForItems: function (reason) {
                var aIndices = this.byId("metadataTable").getSelectedItems();
                for (var i = 0; i < aIndices.length; i++) {

                    aIndices[i]._getBindingContext().getObject().ItemStatus = "Approve";
                    aIndices[i]._getBindingContext().getObject().ItemComments = reason;
                }
                MessageToast.show("Approve Status Updated");
                this.updateMetadataTable();

            },
            setApproveStatusForItem: function (evt) {
                evt.getSource().getBindingContext().getObject().ItemStatus = "Approve";
                this.updateMetadataTable();
            },
            setRejectStatusForItem: function (evt) {
                evt.getSource().getBindingContext().getObject().ItemStatus = "Reject";
                this.updateMetadataTable();
            },
            onRejectItemsPress: function (evt) {
                var aIndices = this.byId("metadataTable").getSelectedItems();
                var sMsg = "";
                if (aIndices.length < 1) {
                    sMsg = "Please select at least one item to reject";
                    MessageToast.show(sMsg);
                    return;
                }
                if (!this.oSubmitDialog) {
                    this.oSubmitDialog = new Dialog({
                        type: DialogType.Message,
                        title: "Confirm",
                        content: [
                            new Label({
                                text: "Do you want to reject these items?",
                                labelFor: "rejectNote"
                            }),
                            new TextArea("rejectNote", {
                                width: "100%",
                                placeholder: "Add comment (required)",
                                liveChange: function (oEvent) {
                                    var sText = oEvent.getParameter("value");
                                    this.oSubmitDialog.getBeginButton().setEnabled(sText.length > 0);
                                }.bind(this)
                            })
                        ],
                        beginButton: new Button({
                            type: ButtonType.Emphasized,
                            text: "OK",
                            enabled: false,
                            press: function () {
                                var sText = sap.ui.getCore().byId("rejectNote").getValue();
                                this.setRejectStatusForItems(sText);
                                //MessageToast.show("Note is: " + sText);
                                this.oSubmitDialog.close();
                                //this.oSubmitDialog = null;
                            }.bind(this)
                        }),
                        endButton: new Button({
                            text: "Cancel",
                            press: function () {
                                this.oSubmitDialog.close();
                                //  this.oSubmitDialog = null;
                            }.bind(this)
                        })
                    });
                }


                this.oSubmitDialog.open();
            },
            onApproveItemsPress: function (evt) {
                var aIndices = this.byId("metadataTable").getSelectedItems();
                var sMsg = "";
                if (aIndices.length < 1) {
                    sMsg = "Please select at least one item to approve";
                    MessageToast.show(sMsg);
                    return;
                }
                if (!this.oApproveDialog) {
                    this.oApproveDialog = new Dialog({
                        type: DialogType.Message,
                        title: "Confirm",
                        content: [
                            new Label({
                                text: "Do you want to approve these items?",
                                labelFor: "approveNote"
                            }),
                            new TextArea("approveNote", {
                                width: "100%",
                                placeholder: "Add comment (required)",
                                liveChange: function (oEvent) {
                                    var sText = oEvent.getParameter("value");
                                    this.oApproveDialog.getBeginButton().setEnabled(sText.length > 0);
                                }.bind(this)
                            })
                        ],
                        beginButton: new Button({
                            type: ButtonType.Emphasized,
                            text: "OK",
                            enabled: false,
                            press: function () {
                                var sText = sap.ui.getCore().byId("approveNote").getValue();
                                this.setApproveStatusForItems(sText);
                                //MessageToast.show("Note is: " + sText);
                                this.oApproveDialog.close();
                                //this.oApproveDialog = null;
                            }.bind(this)
                        }),
                        endButton: new Button({
                            text: "Cancel",
                            press: function () {
                                this.oApproveDialog.close();
                                // this.oApproveDialog = null;
                            }.bind(this)
                        })
                    });
                }


                this.oApproveDialog.open();
            },
            resetItems: function () {
                this.byId("metadataTable").setModel(this.getOriginalModel());
                this.updateMetadataTable();
            },
            resetItem: function (evt) {
                var oTable = this.byId("metadataTable");
                var item = evt.getSource().getBindingContext().getPath();
                var index = item.split('/')[2];
                var originalItem = originalModel.oData.d[index];
                evt.getSource().getBindingContext().getObject().itemStatus = originalItem.ItemStatus;
                evt.getSource().getBindingContext().getObject().itemComments = originalItem.ItemComments;
                evt.getSource().getBindingContext().getObject().AmountInGlobalCurrency = originalItem.AmountInGlobalCurrency;
                this.updateMetadataTable();
            },
            getOriginalModel: function () {
                var newModel = new JSONModel();
                var originalModelData = originalModel.oData;
                var originalModelArrayData = JSON.parse(JSON.stringify(originalModelData));
                newModel.setData(originalModelArrayData);
                return newModel;
            },

            onSearch: function (oEvent) {
                var oTableSearchState = [],
                    sQuery = oEvent.getParameter("query");

                if (sQuery && sQuery.length > 0) {
                    oTableSearchState = [new Filter("GLAccount", FilterOperator.Contains, sQuery)];
                }

                this.getView().byId("metadataTable").getBinding("items").filter(oTableSearchState, "Application");
            },
            updateMetadataTable: function () {
                this.byId("metadataTable").getModel().refresh(true);
                this.byId("metadataTable").getModel().updateBindings(true);
                this.byId("metadataTable").removeSelections(true);
            }

        });
    });
