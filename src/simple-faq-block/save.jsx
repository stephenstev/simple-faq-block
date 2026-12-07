import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { question, answer, isOpen } = attributes;

	return (
		<details { ...useBlockProps.save() } open={ isOpen || undefined }>
			<summary className="sfb-question">
				<RichText.Content value={ question } />
			</summary>
			<RichText.Content tagName="div" className="sfb-answer" value={ answer } />
		</details>
	);
}