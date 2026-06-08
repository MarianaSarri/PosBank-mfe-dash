const { container } = require('webpack');
const ModuleFederationPlugin = container.ModuleFederationPlugin;

module.exports = {
  output: {
    uniqueName: 'mfe-dashboard',
    publicPath: 'auto',
  },
  optimization: {
    runtimeChunk: false,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'mfeDashboard',
      filename: 'remoteEntry.js',
      exposes: {
        './DashboardModule': './src/app/pages/dashboard/dashboard.module.ts',
      },
      shared: {
        '@angular/core': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
        '@angular/common': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
        '@angular/router': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
      },
    }),
  ],
};
