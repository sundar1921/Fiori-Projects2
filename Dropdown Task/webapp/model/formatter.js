sap.ui.define([], function () {
    "use strict";
  
    return {
      getMoviesByHero: function (sHero, oAllMovies) {
        if (!sHero || !oAllMovies || !oAllMovies[sHero]) {
          return [];
        }
        return oAllMovies[sHero];
      }
    };
  });
  