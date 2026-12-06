module.exports = function (config) {
  config.set({
    basePath: '',

    frameworks: ['jasmine'],

    files: [
      {
        pattern: 'src/**/*.spec.ts',
        watched: false,
      },
    ],

    preprocessors: {
      'src/**/*.spec.ts': ['webpack'],
    },

    webpack: {
      mode: 'development',

      resolve: {
        extensions: ['.ts', '.js'],
      },

      module: {
        rules: [
          {
            test: /\.ts$/,
            exclude: /node_modules/,
            use: {
              loader: 'ts-loader',
              options: {
                configFile: 'tsconfig.karma.json',
              },
            },
          },
        ],
      },
    },

    reporters: ['progress', 'junit'],

    junitReporter: {
      outputDir: 'test-results',
      outputFile: 'junit.xml',
      useBrowserName: false,
    },

    plugins: [
      require('karma-jasmine'),
      require('karma-webpack'),
      require('karma-chrome-launcher'),
      require('karma-junit-reporter'),
    ],

    browsers: ['ChromeHeadless'],

    singleRun: true,

    autoWatch: false,
  })
}
