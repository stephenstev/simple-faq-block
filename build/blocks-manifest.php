<?php
// This file is generated. Do not modify it manually.
return array(
	'simple-faq-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/simple-faq-block',
		'version' => '0.1.0',
		'title' => 'FAQ Item',
		'category' => 'widgets',
		'icon' => 'editor-help',
		'description' => 'A question with an answer that opens and closes.',
		'attributes' => array(
			'question' => array(
				'type' => 'string',
				'default' => ''
			),
			'answer' => array(
				'type' => 'string',
				'default' => ''
			),
			'isOpen' => array(
				'type' => 'boolean',
				'default' => false
			)
		),
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'simple-faq-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
