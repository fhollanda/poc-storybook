const fs = require('fs');
const postcss = require('postcss');
const tailwind = require('tailwindcss');
const autoprefixer = require('autoprefixer');

const inputPath = './src/index.css';
const outputPath = './public/tailwind.css';

async function build() {
  try {
    const css = fs.readFileSync(inputPath, 'utf8');
    const result = await postcss([tailwind('./tailwind.config.cjs'), autoprefixer]).process(css, {
      from: inputPath,
      to: outputPath,
    });

    fs.mkdirSync(require('path').dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, result.css);
    if (result.map) fs.writeFileSync(outputPath + '.map', result.map.toString());
    console.log('Wrote', outputPath);
  } catch (err) {
    console.error('Error building Tailwind CSS:', err);
    process.exit(1);
  }
}

build();
