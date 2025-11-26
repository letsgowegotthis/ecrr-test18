// postcss.config.js

module.exports = {
  plugins: [
    // PostCSS가 Tailwind CSS를 플러그인으로 로드하는 표준 방식입니다.
    require('tailwindcss'),
    // PostCSS가 Autoprefixer 플러그인을 로드하는 표준 방식입니다.
    require('autoprefixer'),
  ],
};