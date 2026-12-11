module.exports = {
  plugins: [
    require('autoprefixer'),
    require('cssnano')({
      preset: 'default',
    }),
    require('tailwindcss')({ config: './tailwind.config.js' }),
  ],
}