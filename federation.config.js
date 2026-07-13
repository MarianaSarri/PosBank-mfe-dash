const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mfeDashboard',

  exposes: {
    './DashboardRoute': './src/app/dashboard/dashboard-remote.module.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: false, requiredVersion: 'auto' })
  },

  skip: [
    'apexcharts',
    'ng-apexcharts',
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket'
  ]

});