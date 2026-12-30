import { readFileSync, writeFileSync } from 'node:fs';

const file = name => new URL(name, import.meta.url);
const read = name => readFileSync(file(name), 'utf8');


const embedArtwork = source => source.replace(/(overview-art\.webp|space-background\.webp|wiki-menu\.png)/g, name => 'data:image/' + (name.endsWith('.png')?'png':'webp') + ';base64,' + readFileSync(file(name)).toString('base64'));
const page = read('index.html')
    .replace(/<link href="styles.css" rel="stylesheet"\s*\/>/, () => '<style>\n' + embedArtwork(read('styles.css')) + '</style>')
    .replace(/<script defer="" src="([\w.-]+\.js)">\s*<\/script>/g,
        (_, path) => '<script>\n' + embedArtwork(read(path)).replace(/<\/script/gi, '<\\/script') + '</script>');
writeFileSync(file('Orefarer_Wiki_Standalone_v2.12.html'), page.trimEnd() + '\n');
