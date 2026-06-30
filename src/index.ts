import {SourceEditingEnhanced} from '@ckeditor/ckeditor5-source-editing-enhanced/dist/index.js';
import {EditorConfigTransformer, EditorTransformer} from '@liferay/js-api/editor';

const unique = <T>(items:T[]) => [...new Set(items)];

const editorConfigTransformer: EditorConfigTransformer<any> = (config) => {
	if (config.editorType !== 'ckeditor5') return config;

	return {
		...config,
		extraPlugins: unique([...(config.extraPlugins || []), SourceEditingEnhanced]),
		toolbar: {
			...(typeof config.toolbar === 'object' && !Array.isArray(config.toolbar) ? config.toolbar : {}),
			items: unique([
				...(Array.isArray(config.toolbar) ? config.toolbar : config.toolbar?.items || []),
				'sourceEditingEnhanced',
			]),
		},
	};
};

const editorTransformer: EditorTransformer<any> = (editor) => editor;

export default {editorConfigTransformer, editorTransformer};
