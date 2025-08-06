(function () {
    'use strict';
  
    angular.module('public')
      .service('UserService', UserService);
  
    function UserService() {
      var service = this;
      var savedUser = null;
  
      service.saveUser = function (user) {
        savedUser = user;
      };
  
      service.getUser = function () {
        return savedUser;
      };
    }
  })();
  