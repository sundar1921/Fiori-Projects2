sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageBox"
], function (Controller, MessageBox) {
  "use strict";

  return Controller.extend("nttdata.zloginpage.controller.View1", {

    onInit: function () {
      this._userStore = {
        "admin@example.com": "admin123"
      };
    },

    onLoginPress: function () {
      var username = this.byId("usernameInput").getValue().trim();
      var password = this.byId("passwordInput").getValue().trim();
    
      var foundUser = null;
      for (var key in this._userStore) {
        if (this._userStore[key].username === username || key === username) {
          foundUser = this._userStore[key];
          break;
        }
      }
    
      if (!foundUser) {
        MessageBox.error("User not found. Please register.");
        return;
      }
    
      if (foundUser.password !== password) {
        MessageBox.error("Incorrect password");
        return;
      }
    
      MessageBox.success("Login Success", {
        onClose: function () {
          window.location.href = "https://www.youtube.com";
        }
      });
    },
    

    onRegisterPress: function () {
      this.byId("mainApp").to(this.byId("registerPage"));
    },

    onSubmitPress: function () {
      var firstName = this.byId("firstName").getValue().trim();
      var email = this.byId("email").getValue().trim();
      var password = this.byId("regPassword").getValue().trim();
      var accept = this.byId("accept").getSelected();
      var dob = this.byId("dob").getDateValue();
    
      if (!dob) {
        MessageBox.error("Please enter a valid date of birth (e.g. using the date picker).");
        return;
      }
    
      if (!firstName || !email || !password || !accept) {
        MessageBox.error("Please fill all mandatory fields and accept the declaration.");
        return;
      }
    
      if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
        MessageBox.error("Email must end with @gmail.com");
        return;
      }
    
      this._userStore[email] = {
        username: firstName,
        password: password
      };
    
      MessageBox.success("User Details submitted");
      this.byId("mainApp").back();
    }
    ,

    onNavBack: function () {
      this.byId("mainApp").back();
    }

  });
});
