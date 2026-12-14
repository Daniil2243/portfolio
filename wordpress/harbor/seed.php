<?php
if(!defined('WP_CLI')||!WP_CLI) exit;
function pd_page($title,$content,$type='page'){
 $existing=get_page_by_path(sanitize_title($title),OBJECT,$type);
 if($existing)return $existing->ID;
 $id=wp_insert_post(['post_title'=>$title,'post_name'=>sanitize_title($title),'post_content'=>$content,'post_status'=>'publish','post_type'=>$type],true);
 if(is_wp_error($id)) WP_CLI::error($id->get_error_message());
 return $id;
}
$pages=['Home'=>'We build digital experiences with purpose. Clear strategy, thoughtful design systems, and fast front-end implementation. [portfolio_cases]','Services'=>'<h2>01 / Web development</h2><p>Responsive websites designed around content and conversion paths.</p><h2>02 / Content systems</h2><p>Structured publishing experiences with flexible editing.</p><h2>03 / Digital strategy</h2><p>Define page structure, audience needs, and delivery scope before development.</p>','Work'=>'Explore three fictional case studies. [portfolio_cases]','Insights'=>'Read our sample articles. [portfolio_insights]','About'=>'Harbor is a fictional studio concept. Our approach demonstrates the relationship between strategy, design, and implementation: define an audience, create a clear hierarchy, test interaction, and hand over a maintainable site.','Contact'=>'Tell us about your project. [portfolio_inquiry]'];
$menu=wp_get_nav_menu_object('Primary');$mid=$menu?$menu->term_id:wp_create_nav_menu('Primary');$ids=[];
foreach($pages as $title=>$content){$id=pd_page($title,$content);$ids[$title]=$id;if(!$menu)wp_update_nav_menu_item($mid,0,['menu-item-object-id'=>$id,'menu-item-object'=>'page','menu-item-type'=>'post_type','menu-item-status'=>'publish']);}
set_theme_mod('nav_menu_locations',['primary'=>$mid]);update_option('show_on_front','page');update_option('page_on_front',$ids['Home']);update_option('permalink_structure','/%postname%/');update_option('blog_public',0);
foreach(['Local service website'=>'A fictional service business concept emphasizing clear navigation and inquiry flow.','Retail catalog'=>'A fictional catalog focused on structured product content.','Learning portal'=>'A fictional education concept focused on responsive layouts.'] as $title=>$description)pd_page($title,'<p>'.$description.'</p>','portfolio_case');
foreach([
'Planning a content hierarchy'=>'<p>Start with the main reader question. Give the page a single clear heading, then layer supporting information in order of importance.</p><h2>Map before you build</h2><p>Use a content inventory and label each block by user need. Establish a primary action and descriptive secondary navigation.</p><h2>Review at different widths</h2><p>Verify reading order and avoid relying on visual position alone.</p>',
'Preparing a developer handoff'=>'<p>A good handoff includes intended behavior, not just screenshots. Identify component states, responsive rules, content constraints and accessibility requirements.</p><h2>Document edge cases</h2><p>Describe long titles, empty data, errors and loading states. Review real content before approval.</p>',
'Designing for responsive content'=>'<p>Responsive implementation starts with flexible layout and a meaningful document order. Use intrinsic sizing where appropriate and test keyboard navigation.</p><h2>Test real content</h2><p>Check the narrowest supported viewport, zoom behavior and touch targets. Avoid clipping copy or hiding important actions.</p>'
] as $title=>$article)pd_page($title,$article,'post');
if(!defined('ELEMENTOR_VERSION')) WP_CLI::error('Install Elementor before seeding.');
foreach(array_keys($pages) as $title){
$id=$ids[$title];if(get_post_meta($id,'_elementor_edit_mode',true)==='builder')continue;
$widgets=[['id'=>substr(md5($title.'h'),0,7),'elType'=>'widget','widgetType'=>'heading','settings'=>['title'=>($title==='Home'?'Digital work with direction.':$title),'header_size'=>'h1','typography_typography'=>'custom','typography_font_size'=>['unit'=>'px','size'=>64],'typography_font_size_mobile'=>['unit'=>'px','size'=>36]],'elements'=>[]],['id'=>substr(md5($title.'t'),0,7),'elType'=>'widget','widgetType'=>'text-editor','settings'=>['editor'=>wpautop(wp_kses_post(preg_replace('/\[[^]]+\]/','',$pages[$title])))],'elements'=>[]]];
if(preg_match('/\[[^]]+\]/',$pages[$title],$match)) $widgets[]=['id'=>substr(md5($title.'sc'),0,7),'elType'=>'widget','widgetType'=>'shortcode','settings'=>['shortcode'=>$match[0]],'elements'=>[]];
$data=[['id'=>substr(md5($title.'s'),0,7),'elType'=>'section','settings'=>['layout'=>'boxed'],'elements'=>[['id'=>substr(md5($title.'c'),0,7),'elType'=>'column','settings'=>['_column_size'=>100],'elements'=>$widgets]]]];
update_post_meta($id,'_elementor_edit_mode','builder');update_post_meta($id,'_elementor_template_type','wp-page');update_post_meta($id,'_elementor_version',ELEMENTOR_VERSION);update_post_meta($id,'_elementor_data',wp_slash(wp_json_encode($data)));
}
WP_CLI::success('Demo content seeded');
