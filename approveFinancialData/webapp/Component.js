// @ts-nocheck
// sap.ui.define([
// 	"sap/ui/core/UIComponent",
// 	"sap/ui/Device",
//     "com/budget/approveFinancialData/model/models",
//      "sap/m/MessageToast"
// ], function (UIComponent, Device, models,MessageToast) {
// 	"use strict";

// 	return UIComponent.extend("com.budget.approveFinancialData.Component", {

// 		metadata: {
// 			manifest: "json"
// 		},

// 		/**
// 		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
// 		 * @public
// 		 * @override
// 		 */
// 		init: function () {
// 			// call the base component's init function
// 			UIComponent.prototype.init.apply(this, arguments);

// 			// enable routing
// 			this.getRouter().initialize();

// 			// set the device model
//             this.setModel(models.createDeviceModel(), "device");
            
//             //Get Task Properties
//             var startupParameters = this.getComponentData().startupParameters;
//             this.setModel(startupParameters.taskModel, "task");
//             var taskModel = startupParameters.taskModel;
//             var taskData = taskModel.getData();
//             var taskId = taskData.InstanceID;

//             //Read Task Data
//             var that = this;
//             var contextModel = new sap.ui.model.json.JSONModel(this._getTaskInstancesBaseURL()+"/context");
//             var contextData = contextModel.getData();

//             contextModel.attachRequestCompleted(function () {
//                 contextData = contextModel.getData();
//                 console.log("------------")
//                 console.log(contextData);
//                 var processContext = {};
//                 processContext.context = contextData;
//                 processContext.context.task = {};
//                 processContext.context.task.Title = taskData.TaskTitle;
//                 processContext.context.task.Priority = taskData.Priority;
//                 processContext.context.task.Status = taskData.Status;

//                 if (taskData.Priority === "HIGH") {
//                     processContext.context.task.PriorityState = "Warning";
//                 } else if (taskData.Priority === "VERY HIGH") {
//                     processContext.context.task.PriorityState = "Error";
//                 } else {
//                     processContext.context.task.PriorityState = "Success";
//                 }

//                 processContext.context.task.CreatedOn = taskData.CreatedOn.toDateString();

//                 // get task description and add it to the model
//                 startupParameters.inboxAPI.getDescription("NA", taskData.InstanceID).done(function (dataDescr) {
//                     processContext.context.task.Description = dataDescr.Description;
//                     contextModel.setProperty("/task/Description", dataDescr.Description);
//                 }).
//                     fail(function (errorText) { });

//                 contextModel.setData(processContext.context);
//                 that.setModel(contextModel);

//             });

//            /* var oNegativeAction = {
//                 sBtnTxt: "Reject",
//                 onBtnPressed: function (e) {
//                     var viewModel = that.getModel();
//                     var contxt = viewModel.getData();
//                     that._rejectTask(that.oComponentData.inboxHandle.attachmentHandle.detailModel.getData().InstanceID, "No")
//                 }
//             };

//             var oPositiveAction = {
//                 sBtnTxt: "Approve",
//                 onBtnPressed: function (e) {
//                     var viewModel = that.getModel();
//                     var contxt = viewModel.getData();
//                     that._completeTask(that.oComponentData.inboxHandle.attachmentHandle.detailModel.getData().InstanceID, "Yes")
//                 }
//             };*/
//             var oSendAction = {
//                 sBtnTxt: "Send",
//                 onBtnPressed: function (e) {
//                     var viewModel = that.getModel();
//                     var contxt = viewModel.getData();
//                     that._completeTask(that.oComponentData.inboxHandle.attachmentHandle.detailModel.getData().InstanceID, "Yes","submit")
//                 }
//             };
//             /*startupParameters.inboxAPI.addAction({
//                 action: oNegativeAction.sBtnTxt,
//                 label: oNegativeAction.sBtnTxt,
//                 type: "Reject"
//             }, oNegativeAction.onBtnPressed);

//             startupParameters.inboxAPI.addAction({
//                 action: oPositiveAction.sBtnTxt,
//                 label: oPositiveAction.sBtnTxt,
//                 type: "Accept"
//             }, oPositiveAction.onBtnPressed); */

//              startupParameters.inboxAPI.addAction({
//                 action: oSendAction.sBtnTxt,
//                 label: oSendAction.sBtnTxt
//             }, oSendAction.onBtnPressed);
//         },
//         _rejectTask: function (taskId, approvalStatus) {
//             var comment = this.getModel().getData().ApproverComment;
//             var token = this._fetchToken();
//             var that = this;
//             $.ajax({
//                 url: this._getTaskInstancesBaseURL(),
//                 method: "PATCH",
//                 contentType: "application/json",
//                 async: false,
//                 data: "{\"status\": \"COMPLETED\", \"context\": {\"approved\":\"" + approvalStatus + "\"},\"ApproverComment\":\"" + comment + "\"}}",
//                 headers: {
//                     "X-CSRF-Token": token
//                 }
//             });
//             that._refreshTask();
//         },
//         _completeTask: function (taskId,approvalStatus,outcomeId) {
//             var that = this;
//             var responseRemoveRejectedItems = that.removeRejectedItems();
//             if(  responseRemoveRejectedItems == "Invalid")
//             {
//                 return;
//             }
//              //Change Start on 08/29/2024
//             //Rejection not working as 'approved' is passed as "Yes" even in case of Full Rejection. 
//             //Hence setting approvalStatus == "No" incase of Full Rejection 
//             else if( responseRemoveRejectedItems == "No")
//             {
//                     approvalStatus = "No";
//             }
//            //Change End
//             var comment = this.getModel().getData().ApproverComment;
//             var token = this._fetchToken();
//             var rejectedItems = JSON.stringify(this.getModel().oData.RejectedCollection);
//             var d = JSON.stringify(this.getModel().oData.d);             
//             var dataToUpdate = "{\"status\": \"COMPLETED\",\"decision\":\"" + outcomeId + "\", \"context\": {\"approved\":\"" + approvalStatus + "\",\"ApproverComment\":\"" + comment 
//                     + "\",\"RejectedCollection\":" + rejectedItems
//                     + ",\"d\":" + d + ",\"metadata\":{\"TotalAmount\":" + this.getModel().oData.metadata.TotalAmount + "}}}";
        
//                     $.ajax({
//                     url: this._getTaskInstancesBaseURL(),
//                     method: "PATCH",
//                     contentType: "application/json",
//                     async: false,
//                     data: dataToUpdate,
//                     headers: {
//                         "X-CSRF-Token": token
//                     },
//                     success: function (result, xhr, data) {
//                         that._refreshTask();
//                     }
//                 });

     
//         }, 
//         removeRejectedItems:function()
//         {
           
//             var oModel = this.getModel();
//             var modelData = oModel.oData.d;
           
//             var array = [];
//             var emptyCommentsRejectedItems = [];
//             var rejectedArray = [];

//             var i = 0;
//             for (i = 0; i < modelData.length; i++) 
//             {
//                 if(modelData[i].ItemStatus == "Reject")
//                 {
//                      rejectedArray.push(i);
//                      var xpathResult = document.evaluate( "(//*[contains(@headers,'CommentsColumn')]/descendant::input)["+(i+1)+"]", document, null, XPathResult.ANY_TYPE , null );
//                      //   alert( 'This document contains input ' + xpathResult.stringValue + ' elements' );
//                        var input = xpathResult.iterateNext();
//                     if(modelData[i].ItemComments == "")
//                     {
//                         emptyCommentsRejectedItems.push(modelData[i].GLAccount);
//                         //input.required = true;
//                          // input.setValueState("Error"); 
//                     }
//                     else
//                     {
//                          //input.required = false;
//                         // input.setValueState("None"); 
//                     }
                   
//                 }
//             }
//             if(rejectedArray.length == modelData.length)
//             {
//                 MessageToast.show("All items will be rejected and Status will be Completed ");
//                 return "No";
            
//             }
//             else if(emptyCommentsRejectedItems.length > 0)
//             {
//                  MessageToast.show("Comments are not maintained for the rejected items for Account Numbers : " + emptyCommentsRejectedItems + "\nPlease try again");
//                  return "Invalid";
//             }

//         var i = 0;
//         var netAmount = 0;
//         //var items = $.context.d;
//         for (i = 0; i < modelData.length; i++) {
//                 if(modelData[i].ItemStatus == "Approve")
//                 {
//                     netAmount += parseFloat(modelData[i].AmountInGlobalCurrency);
                    
//                 }
//                 else if(modelData[i].ItemStatus == "Reject")
//                 {
//                     modelData[i].ItemStatus = "Rejected";
//                     modelData[i].RejectedBy =  oModel.oData.CurrentApproverGroup;
//                     var removed = modelData.splice(i, 1);
//                     array.push(removed[0]);
//                     oModel.oData.RejectedCollection.push(removed[0]);
//                     i--;
                    
//                 }
   
//             }
//             oModel.oData.metadata.TotalAmount = netAmount;
//             this.getModel().refresh(true);
//             return "Yes";
//         },
     
//         _fetchToken: function () {
//             var token;
//             $.ajax({
//                 url: this._getWorkflowRuntimeBaseURL()+"/xsrf-token",
//                 method: "GET",
//                 async: false,
//                 headers: {
//                     "X-CSRF-Token": "Fetch",
//                 },
//                 success: function (result, xhr, data) {
//                     token = data.getResponseHeader("X-CSRF-Token");
//                 }
//             });
//             return token;
//         },

//         _refreshTask: function () {
//             this.getComponentData().startupParameters.inboxAPI.updateTask("NA", this.getTaskInstanceID());
//             this.setBusy(false);
//         },
//         _getTaskInstancesBaseURL: function () {
         
            
//               return this._getWorkflowRuntimeBaseURL() + "/task-instances/" + this.getTaskInstanceID();
//         },
        
//         _getBaseURL: function () {
//             var appId = this.getManifestEntry("/sap.app/id");
//             var appPath = appId.replaceAll(".", "/");
//             var appModulePath = jQuery.sap.getModulePath(appPath);

//             return appModulePath;
//         },
          
//         _getWorkflowRuntimeBaseURL: function () {
           
//             var appId = this.getManifestEntry("/sap.app/id");
//             var appPath = appId.replaceAll(".", "/");
//             var appModulePath = jQuery.sap.getModulePath(appPath);
  
//             return appModulePath + "/bpmworkflowruntime/v1";
            
//         },
        
//         getTaskInstanceID: function() {
//             return this.getModel("task").getData().InstanceID;
//         }


        
// 	});
// });



//new one as it has startup parametres issue replaced on 12-11-25
sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "com/budget/approveFinancialData/model/models",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/m/library",
    "jquery.sap.global"
], function (UIComponent, Device, models, MessageToast, JSONModel, jQuery) {
    "use strict";

    return UIComponent.extend("com.budget.approveFinancialData.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // enable routing
            this.getRouter().initialize();

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // Safe access to componentData and startupParameters
            var oCompData = (this.getComponentData && this.getComponentData()) || {};
            var startupParameters = oCompData.startupParameters || {};

            // If there is a taskModel provided by the inbox runtime, set it as named model "task".
            if (startupParameters.taskModel) {
                this.setModel(startupParameters.taskModel, "task");
            } else {
                // create an empty task model so getModel("task") never returns undefined
                this.setModel(new JSONModel({}), "task");
            }

            // Capture taskData safely (may be empty if running standalone)
            var oTaskModel = this.getModel("task");
            var taskData = (oTaskModel && oTaskModel.getData()) || {};
            var taskId = taskData.InstanceID || null;

            // Read Task Data: use JSONModel + loadData so we don't try to read data synchronously
            var that = this;
            var contextModel = new JSONModel();
            // only attempt to load if we have a taskId
            if (taskId) {
                var sContextUrl = this._getTaskInstancesBaseURL() + "/context";
                // loadData is asynchronous; attachRequestCompleted will run after load
                contextModel.loadData(sContextUrl);
            } else {
                // No task id (standalone) — leave empty model
                // optionally could set default context here
            }

            contextModel.attachRequestCompleted(function () {
                try {
                    var contextData = contextModel.getData() || {};
                    var processContext = {};
                    processContext.context = contextData;
                    processContext.context.task = processContext.context.task || {};
                    processContext.context.task.Title = taskData.TaskTitle || "";
                    processContext.context.task.Priority = taskData.Priority || "";
                    processContext.context.task.Status = taskData.Status || "";

                    if (taskData.Priority === "HIGH") {
                        processContext.context.task.PriorityState = "Warning";
                    } else if (taskData.Priority === "VERY HIGH") {
                        processContext.context.task.PriorityState = "Error";
                    } else {
                        processContext.context.task.PriorityState = "Success";
                    }

                    if (taskData.CreatedOn && typeof taskData.CreatedOn === "object" && taskData.CreatedOn.toDateString) {
                        processContext.context.task.CreatedOn = taskData.CreatedOn.toDateString();
                    } else {
                        processContext.context.task.CreatedOn = taskData.CreatedOn || "";
                    }

                    // get task description (guard that inboxAPI exists)
                    if (startupParameters.inboxAPI && startupParameters.inboxAPI.getDescription && taskData.InstanceID) {
                        startupParameters.inboxAPI.getDescription("NA", taskData.InstanceID)
                            .done(function (dataDescr) {
                                try {
                                    processContext.context.task.Description = dataDescr && dataDescr.Description ? dataDescr.Description : "";
                                    contextModel.setProperty("/task/Description", processContext.context.task.Description);
                                } catch (e) { /* ignore */ }
                            })
                            .fail(function () { /* ignore */ });
                    }

                    // set the composed context into contextModel and component view model
                    contextModel.setData(processContext.context);
                    that.setModel(contextModel);

                } catch (err) {
                    // fail gracefully and log
                    jQuery.sap.log.error("Context model requestCompleted error: " + err);
                }
            });

            // Add action to inbox API only if inboxAPI exists
            if (startupParameters.inboxAPI && typeof startupParameters.inboxAPI.addAction === "function") {
                var oSendAction = {
                    sBtnTxt: "Send",
                    onBtnPressed: function () {
                        try {
                            var viewModel = that.getModel();
                            // guard access to attachmentHandle chain
                            var instanceId = null;
                            if (that.oComponentData && that.oComponentData.inboxHandle && that.oComponentData.inboxHandle.attachmentHandle && that.oComponentData.inboxHandle.attachmentHandle.detailModel) {
                                var detail = that.oComponentData.inboxHandle.attachmentHandle.detailModel.getData();
                                instanceId = detail && detail.InstanceID;
                            }
                            // fallback to task model InstanceID
                            var taskInstance = that.getTaskInstanceID ? that.getTaskInstanceID() : null;
                            instanceId = instanceId || taskInstance;
                            // call complete with safe arguments
                            that._completeTask(instanceId, "Yes", "submit");
                        } catch (e) {
                            jQuery.sap.log.error("onSendAction error: " + e);
                        }
                    }
                };

                try {
                    startupParameters.inboxAPI.addAction({
                        action: oSendAction.sBtnTxt,
                        label: oSendAction.sBtnTxt
                    }, oSendAction.onBtnPressed);
                } catch (e) {
                    jQuery.sap.log.error("Failed to add inbox action: " + e);
                }
            }
        },

        _rejectTask: function (taskId, approvalStatus) {
            var comment = (this.getModel() && this.getModel().getData() && this.getModel().getData().ApproverComment) || "";
            var token = this._fetchToken();
            var that = this;
            if (!taskId) {
                MessageToast.show("Task id not available for reject.");
                return;
            }
            try {
                $.ajax({
                    url: this._getTaskInstancesBaseURL(),
                    method: "PATCH",
                    contentType: "application/json",
                    async: false,
                    data: JSON.stringify({
                        status: "COMPLETED",
                        context: { approved: approvalStatus },
                        ApproverComment: comment
                    }),
                    headers: {
                        "X-CSRF-Token": token
                    }
                });
                that._refreshTask();
            } catch (e) {
                jQuery.sap.log.error("Reject AJAX error: " + e);
            }
        },

        _completeTask: function (taskId, approvalStatus, outcomeId) {
            var that = this;
            var responseRemoveRejectedItems = that.removeRejectedItems();
            if (responseRemoveRejectedItems === "Invalid") {
                return;
            } else if (responseRemoveRejectedItems === "No") {
                approvalStatus = "No";
            }

            var oModel = this.getModel();
            if (!oModel) {
                MessageToast.show("Model not available to complete task.");
                return;
            }
            var modelData = oModel.getData() || {};

            var comment = modelData.ApproverComment || "";
            var token = this._fetchToken();

            // Safely extract collections and metadata (fall back to defaults)
            var rejectedItems = modelData.RejectedCollection ? JSON.stringify(modelData.RejectedCollection) : JSON.stringify([]);
            var d = modelData.d ? JSON.stringify(modelData.d) : (modelData.d === undefined ? JSON.stringify([]) : JSON.stringify(modelData.d));
            var metadata = modelData.metadata || {};
            var totalAmount = metadata.TotalAmount || 0;

            var payload = {
                status: "COMPLETED",
                decision: outcomeId || "",
                context: {
                    approved: approvalStatus,
                    ApproverComment: comment,
                    RejectedCollection: modelData.RejectedCollection || [],
                    d: modelData.d || modelData.d || [],
                    metadata: {
                        TotalAmount: totalAmount
                    }
                }
            };

            try {
                $.ajax({
                    url: this._getTaskInstancesBaseURL(),
                    method: "PATCH",
                    contentType: "application/json",
                    async: false,
                    data: JSON.stringify(payload),
                    headers: {
                        "X-CSRF-Token": token
                    },
                    success: function () {
                        that._refreshTask();
                    },
                    error: function (err) {
                        jQuery.sap.log.error("Complete task AJAX error: " + err);
                        MessageToast.show("Error completing task.");
                    }
                });
            } catch (e) {
                jQuery.sap.log.error("CompleteTask error: " + e);
            }
        },

        removeRejectedItems: function () {
            var oModel = this.getModel();
            var modelData = (oModel && oModel.getData()) || {};
            // support both shapes: modelData.d (array) or modelData (array)
            var arrData = Array.isArray(modelData.d) ? modelData.d : (Array.isArray(modelData) ? modelData : (modelData.d || []));

            var array = [];
            var emptyCommentsRejectedItems = [];
            var rejectedArray = [];

            for (var i = 0; i < arrData.length; i++) {
                if (arrData[i].ItemStatus == "Reject") {
                    rejectedArray.push(i);
                    if (!arrData[i].ItemComments || arrData[i].ItemComments === "") {
                        emptyCommentsRejectedItems.push(arrData[i].GLAccount || ("idx" + i));
                    }
                }
            }

            if (rejectedArray.length === arrData.length && arrData.length > 0) {
                MessageToast.show("All items will be rejected and Status will be Completed ");
                return "No";
            } else if (emptyCommentsRejectedItems.length > 0) {
                MessageToast.show("Comments are not maintained for the rejected items for Account Numbers : " + emptyCommentsRejectedItems + "\nPlease try again");
                return "Invalid";
            }

            var netAmount = 0;
            var rejectedCollection = oModel.getProperty("/RejectedCollection") || [];

            // iterate over a copy since we'll mutate arrData
            for (i = 0; i < arrData.length; i++) {
                if (arrData[i].ItemStatus == "Approve") {
                    netAmount += parseFloat(arrData[i].AmountInGlobalCurrency) || 0;
                } else if (arrData[i].ItemStatus == "Reject") {
                    arrData[i].ItemStatus = "Rejected";
                    arrData[i].RejectedBy = oModel.getProperty("/CurrentApproverGroup") || "";
                    var removed = arrData.splice(i, 1);
                    array.push(removed[0]);
                    rejectedCollection.push(removed[0]);
                    i--;
                }
            }

            // update model metadata / rejected collection in a safe way
            var metadata = oModel.getProperty("/metadata") || {};
            metadata.TotalAmount = netAmount;
            oModel.setProperty("/metadata", metadata);
            oModel.setProperty("/RejectedCollection", rejectedCollection);
            oModel.refresh(true);

            return "Yes";
        },

        _fetchToken: function () {
            var token;
            try {
                $.ajax({
                    url: this._getWorkflowRuntimeBaseURL() + "/xsrf-token",
                    method: "GET",
                    async: false,
                    headers: {
                        "X-CSRF-Token": "Fetch"
                    },
                    success: function (result, xhr, data) {
                        token = data.getResponseHeader("X-CSRF-Token");
                    },
                    error: function () {
                        jQuery.sap.log.error("Failed to fetch XSRF token.");
                    }
                });
            } catch (e) {
                jQuery.sap.log.error("Token fetch error: " + e);
            }
            return token;
        },

        _refreshTask: function () {
            var compData = (this.getComponentData && this.getComponentData()) || {};
            var startupParameters = compData.startupParameters || {};
            if (startupParameters.inboxAPI && typeof startupParameters.inboxAPI.updateTask === "function") {
                try {
                    startupParameters.inboxAPI.updateTask("NA", this.getTaskInstanceID());
                } catch (e) {
                    jQuery.sap.log.error("updateTask error: " + e);
                }
            }
            this.setBusy(false);
        },

        _getTaskInstancesBaseURL: function () {
            var id = this.getTaskInstanceID();
            if (!id) {
                // fallback: form base URL even if ID is not available
                return this._getWorkflowRuntimeBaseURL() + "/task-instances/";
            }
            return this._getWorkflowRuntimeBaseURL() + "/task-instances/" + id;
        },

        _getBaseURL: function () {
            var appId = this.getManifestEntry("/sap.app/id");
            var appPath = appId.replaceAll(".", "/");
            var appModulePath = jQuery.sap.getModulePath(appPath);
            return appModulePath;
        },

        _getWorkflowRuntimeBaseURL: function () {
            var appId = this.getManifestEntry("/sap.app/id");
            var appPath = appId.replaceAll(".", "/");
            var appModulePath = jQuery.sap.getModulePath(appPath);
            return appModulePath + "/bpmworkflowruntime/v1";
        },

        getTaskInstanceID: function () {
            var oTaskModel = this.getModel("task");
            var taskData = (oTaskModel && oTaskModel.getData()) || {};
            return taskData.InstanceID || null;
        }
    });
});
