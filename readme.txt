=== Simple FAQ Block ===
Contributors:      steve003
Tags:              block, faq, accordion, gutenberg
Tested up to:      7.1
Stable tag:        0.1.0
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

A simple, accessible FAQ block for the WordPress block editor, using the native details/summary toggle.

== Description ==

Simple FAQ Block adds a question-and-answer item to the block editor. Visitors click the question to show or hide the answer.

* Editable question and answer (RichText)
* "Open by default" setting in the block sidebar
* Uses the native HTML details/summary element: accessible and needs no JavaScript on the front end
* +/- open and close marker, styled with SCSS
* Built with @wordpress/create-block and @wordpress/scripts

== Installation ==

1. Upload the `simple-faq-block` folder to `/wp-content/plugins/`, or install the zip through Plugins > Add New > Upload Plugin.
2. Activate the plugin.
3. In the block editor, add the "Simple FAQ Block" block and type your question and answer.

== Frequently Asked Questions ==

= Can I show the answer open by default? =

Yes. Select the block and turn on "Open by default" in the sidebar.

= Does it need JavaScript on the front end? =

No. The toggle uses the browser's built-in details/summary element.

== Changelog ==

= 0.1.0 =
* Initial release.