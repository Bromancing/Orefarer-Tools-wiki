import { readFileSync, writeFileSync } from 'node:fs';

const file = name => new URL(name, import.meta.url);
const read = name => readFileSync(file(name), 'utf8');
const data = JSON.parse(read('data.json'));

const embedArtwork = source => source.replace(/(overview-art|space-background)\.webp/g,
    name => 'data:image/webp;base64,' + readFileSync(file(name)).toString('base64'));
const page = read('index.html')
    .replace(/<link href="styles.css" rel="stylesheet"\s*\/>/, () => '<style>\n' + embedArtwork(read('styles.css')) + '</style>')
    .replace(/<script defer="" src="([\w.-]+\.js)">\s*<\/script>/g,
        (_, path) => '<script>\n' + embedArtwork(read(path)).replace(/<\/script/gi, '<\\/script') + '</script>');
writeFileSync(file('Orefarer_Wiki_Standalone_v2.09.html'), page.trimEnd() + '\n');
