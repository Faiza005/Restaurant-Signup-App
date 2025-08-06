(function () {
    'use strict';
  
    angular.module('public')
      .controller('SignUpController', SignUpController);
  
    SignUpController.$inject = ['UserService', '$http'];
  
    function SignUpController(UserService, $http) {
      var ctrl = this;
      ctrl.user = {};
      ctrl.invalidFavorite = false;
      ctrl.completed = false;
  
      ctrl.submit = function () {
        var fav = ctrl.user.favoriteDish;
  
        if (!fav || fav.length < 2) {
          ctrl.invalidFavorite = true;
          return;
        }
  
        var category = fav[0].toUpperCase();
        var number = fav.substring(1);
        var url = `https://coursera-jhu-default-rtdb.firebaseio.com/menu_items/${category}/menu_items/${number}.json`;
  
        $http.get(url).then(function (response) {
          if (response.data) {
            ctrl.invalidFavorite = false;
            ctrl.completed = true;
            ctrl.user.menuItem = response.data;
            UserService.saveUser(ctrl.user);
          } else {
            ctrl.invalidFavorite = true;
            ctrl.completed = false;
          }
        }).catch(function () {
          ctrl.invalidFavorite = true;
          ctrl.completed = false;
        });
      };
    }
  })();
  