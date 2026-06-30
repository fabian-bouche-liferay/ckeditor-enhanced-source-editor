import {build} from 'esbuild';

const EXTERNAL_PREFIXES = [
	'@ckeditor/',
	'@clayui/',
	'@liferay/',
	'react',
	'react-dom',
];

const BUNDLED_PACKAGES = [
	'@ckeditor/ckeditor5-source-editing-enhanced',
];

const externalPlugin = {
	name: 'external-plugin',
	setup(build) {
		build.onResolve({filter: /.*/}, (args) => {
			const id = args.path;
			if (BUNDLED_PACKAGES.some((pkg) => id.startsWith(pkg))) return null;
			if (EXTERNAL_PREFIXES.some((prefix) => id.startsWith(prefix))) {
				return {path:id, external:true};
			}
			return null;
		});
	},
};

await build({
	bundle:true,
	entryPoints:['src/index.ts'],
	format:'esm',
	outdir:'build',
	entryNames:'[name]-[hash]',
	plugins:[externalPlugin],
});

console.log('Build completed');
