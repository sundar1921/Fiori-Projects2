sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/ui/core/Fragment",
  "sap/m/MessageToast"
], function (Controller, JSONModel, Fragment, MessageToast) {
  "use strict";

  return Controller.extend("nttdata.zdropdown.controller.View1", {
    onInit: function () {
      var oModel = new JSONModel({
        selectedHero: "none",
        selectedMovie: {},
        allMovies: {
          pawan: [
            { movieName: "Kushi", director: "SJ Surya", year: "2002", verdict: "Hit" },
            { movieName: "Panja", director: "Vishnu Vardhan", year: "2009", verdict: "Flop" },
            { movieName: "Gabbar Singh", director: "Harish Shankar", year: "2012", verdict: "BlockBuster" },
            { movieName: "AD", director: "Trivikram", year: "2013", verdict: "Industry Hit" }
          ],
          rajini: [
            { movieName: "Dhalapathi", director: "ManiRatnam", year: "1998", verdict: "Hit" },
            { movieName: "Robo", director: "Shankar", year: "2010", verdict: "Industry Hit" },
            { movieName: "Kabali", director: "PA Ranjith", year: "2016", verdict: "Disaster" },
            { movieName: "Petta", director: "KA", year: "2019", verdict: "Hit" }
          ],
          nani: [
            { movieName: "Eega", director: "Rajamouli", year: "2010", verdict: "Hit" },
            { movieName: "Jersey", director: "Gowtham", year: "2019", verdict: "BB" },
            { movieName: "SSR", director: "Rahul", year: "2021", verdict: "Hit" },
            { movieName: "AS", director: "Vivek", year: "2023", verdict: "Flop" }
          ],
          prabhas: [
            { movieName: "Bahubali", director: "SSR", year: "2015", verdict: "IH" },
            { movieName: "Saaho", director: "Sujeeth", year: "2019", verdict: "Flop" },
            { movieName: "Salaar", director: "Neel", year: "2023", verdict: "BB" },
            { movieName: "Adipurush", director: "Om Raut", year: "2023", verdict: "Disaster" }
          ]
        }
      });
      this.getView().setModel(oModel);
    },

    onHeroChange: function (oEvent) {
      var sKey = oEvent.getSource().getSelectedKey();
      var oView = this.getView();
      var oModel = oView.getModel();
      var oContainer = this.byId("formContainer");
      oContainer.removeAllItems();
      oModel.setProperty("/selectedMovie", {});

      if (sKey === "none") return;
      Fragment.load({
        name: `nttdata.zdropdown.fragment.Form${sKey.charAt(0).toUpperCase() + sKey.slice(1)}`,
        controller: this
      }).then(function (oFragment) {
        oContainer.addItem(oFragment);
      });
    },


    onValueHelpRequest: function () {
      var oModel = this.getView().getModel();
      var selectedHero = oModel.getProperty("/selectedHero");
      oModel.setProperty("/dialogMovies", oModel.getProperty(`/allMovies/${selectedHero}`));

      if (!this._oDialog) {
        Fragment.load({
          name: "nttdata.zdropdown.fragment.MovieDialog",
          controller: this
        }).then((oDialog) => {
          this._oDialog = oDialog;
          this.getView().addDependent(oDialog);
          this._oDialog.open();
        });
      } else {
        this._oDialog.open();
      }
    },



    onMovieSelected: function (oEvent) {
      var oItem = oEvent.getParameter("listItem");
      var sTitle = oItem.getTitle();
      var sHero = this.getView().getModel().getProperty("/selectedHero");
      var aMovies = this.getView().getModel().getProperty(`/allMovies/${sHero}`);
      var oSelectedMovie = aMovies.find(m => m.movieName === sTitle);

      this.getView().getModel().setProperty("/selectedMovie", oSelectedMovie);
      this._oDialog.close();
    },

    getMoviesByHero: function (sHero, oAllMovies) {
      if (!sHero || !oAllMovies || !oAllMovies[sHero]) {
        return [];
      }
      return oAllMovies[sHero];
    },
    onCancelDialog: function () {
      if (this._oDialog) {
        this._oDialog.close();
      }
    },
    onPrint: function () {
      var oMovie = this.getView().getModel().getProperty("/selectedMovie");
      var sDetails = `
        Movie: ${oMovie.movieName}
        Director: ${oMovie.director}
        Year: ${oMovie.year}
        Verdict: ${oMovie.verdict}
      `;
      window.print();
    }
    
    

  });
});
