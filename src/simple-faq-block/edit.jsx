import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';
import './editor.scss';

export default function Edit( { attributes, setAttributes } ) {
	const { question, answer, isOpen } = attributes;

	return (
		<>
			{ /* Right sidebar settings */ }
			<InspectorControls>
				<PanelBody title={ __( 'FAQ settings', 'simple-faq-block' ) }>
					<ToggleControl
						label={ __( 'Open by default', 'simple-faq-block' ) }
						checked={ isOpen }
						onChange={ ( value ) => setAttributes( { isOpen: value } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>

			{ /* The block itself */ }
			<div { ...useBlockProps() }>
				<RichText
					tagName="p"
					className="sfb-question"
					value={ question }
					onChange={ ( value ) => setAttributes( { question: value } ) }
					placeholder={ __( 'Write the question…', 'simple-faq-block' ) }
					allowedFormats={ [] }
				/>
				<RichText
					tagName="p"
					className="sfb-answer"
					value={ answer }
					onChange={ ( value ) => setAttributes( { answer: value } ) }
					placeholder={ __( 'Write the answer…', 'simple-faq-block' ) }
				/>
			</div>
		</>
	);
}