(function () {
    'use strict';
  
    angular.module('public', ['ngRoute'])
      .config(function($routeProvider) {
        $routeProvider
          .when('/signup', {
            templateUrl: 'signup.html',
            controller: 'SignUpController',
            controllerAs: 'ctrl'
          })
          .when('/myinfo', {
            templateUrl: 'myinfo.html',
            controller: 'MyInfoController',
            controllerAs: 'ctrl'
          })
          .otherwise({redirectTo: '/signup'});
      });
  
  })();
  