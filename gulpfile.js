import pkg from "gulp"
const{ src, dest, watch, parallel } = pkg;
import sassPackage from 'sass';
const sass = gulpSass(sassPackage);

//CSS
import gulpSass from 'gulp-sass';
import plumber from 'gulp-plumber';
import autoprefixer from "autoprefixer";
import cssnanoPlugin from "cssnano";
import postcss from "gulp-postcss";
import SourceMap from "gulp-sourcemaps";

//Imagenes
import cache from 'gulp-cache';
import imagemin from 'gulp-imagemin';
import webp from 'gulp-webp';
import avif from 'gulp-avif';

//JavaScript
import terser from 'gulp-terser-js';

function css(done) {
  src('src/scss/**/*.scss') //Identificamos el archivo .scss a compilar
    .pipe(SourceMap.init())
    .pipe(plumber()) 
    .pipe(sass()) //Lo compilamos
    .pipe(postcss([autoprefixer(), cssnanoPlugin()]))
    .pipe(SourceMap.write('.'))
    .pipe(dest('build/css')); //Lo almacenamos en el disco duro
  done();
}

function versionWebp(done) {
  const opciones = {
    quality: 50,
  };
  src('src/img/**/*.{jpg,png}')
    .pipe(webp(opciones))
    .pipe(dest('build/img'));
  done();
}

function imagenes(done) {
  const opciones = {
    optimizationLevel: 3
  };
  src('src/img/**/*.{jpg,png}')
    .pipe(cache(imagemin(opciones)))
    .pipe(dest('build/img'));
  done();
}

function versionAvif(done) {
  const opciones = {
    quality: 50,
  };
  src('src/img/**/*.{jpg,png}')
    .pipe(avif(opciones))
    .pipe(dest('build/img'));
  done();
}

function javascript(done) {
  src('src/js/**/*.js')
  .pipe(SourceMap.init())
  .pipe(terser())
  .pipe(SourceMap.write('.'))
  .pipe(dest('build/js'));
  done();
}

function dev(done) {
  watch('src/scss/**/*.scss', css);
  watch('src/js/**/*.js', javascript);
  done();
}

export {css}
export {javascript}
export {imagenes}
export {versionWebp}
export {versionAvif}
export {dev}

export const build = parallel(imagenes, versionWebp, versionAvif, javascript, dev);
