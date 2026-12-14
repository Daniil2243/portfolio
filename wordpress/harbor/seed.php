<?php
if(!defined('WP_CLI')||!WP_CLI) exit;
function pd_page($title,$content,$type='page'){
 $existing=get_page_by_path(sanitize_title($title),OBJECT,$type);
 if($existing)return $existing->ID;
 $id=wp_insert_post(['post_title'=>$title,'post_name'=>sanitize_title($title),'post_content'=>$content,'post_status'=>'publish','post_type'=>$type],true);
 if(is_wp_error($id)) WP_CLI::error($id->get_error_message());
 return $id;
}
$pages=['Home'=>'Explore our fictional agency and selected concept work.','Services'=>'Web development and content systems. Responsive implementation and digital strategy.','Work'=>'Explore three fictional case studies. [portfolio_cases]','Insights'=>'Read our sample articles. [portfolio_insights]','About'=>'A demonstration of an editable B2B agency website.','Contact'=>'Tell us about your project. [portfolio_inquiry]'];
$menu=wp_get_nav_menu_object('Primary');$mid=$menu?$menu->term_id:wp_create_nav_menu('Primary');$ids=[];
foreach($pages as $title=>$content){$id=pd_page($title,$content);$ids[$title]=$id;if(!$menu)wp_update_nav_menu_item($mid,0,['menu-item-object-id'=>$id,'menu-item-object'=>'page','menu-item-type'=>'post_type','menu-item-status'=>'publish']);}
set_theme_mod('nav_menu_locations',['primary'=>$mid]);update_option('show_on_front','page');update_option('page_on_front',$ids['Home']);update_option('permalink_structure','/%postname%/');update_option('blog_public',0);
foreach(['Local service website'=>'A fictional service business concept emphasizing clear navigation and inquiry flow.','Retail catalog'=>'A fictional catalog focused on structured product content.','Learning portal'=>'A fictional education concept focused on responsive layouts.'] as $title=>$description)pd_page($title,'<p>'.$description.'</p>','portfolio_case');
foreach(['Planning a content hierarchy','Preparing a developer handoff'] as $title)pd_page($title,'<p>Define the audience, document content requirements and review responsive behavior before delivery.</p>','post');
if(!defined('ELEMENTOR_VERSION')) WP_CLI::error('Install Elementor before seeding.');
foreach(['Home','Services','About'] as $title){
$id=$ids[$title];if(get_post_meta($id,'_elementor_edit_mode',true)==='builder')continue;
$widgets=[['id'=>substr(md5($title.'h'),0,7),'elType'=>'widget','widgetType'=>'heading','settings'=>['title'=>$title,'header_size'=>'h2'],'elements'=>[]],['id'=>substr(md5($title.'t'),0,7),'elType'=>'widget','widgetType'=>'text-editor','settings'=>['editor'=>wpautop(wp_strip_all_tags($pages[$title]))],'elements'=>[]]];
$data=[['id'=>substr(md5($title.'s'),0,7),'elType'=>'section','settings'=>['layout'=>'boxed'],'elements'=>[['id'=>substr(md5($title.'c'),0,7),'elType'=>'column','settings'=>['_column_size'=>100],'elements'=>$widgets]]]];
update_post_meta($id,'_elementor_edit_mode','builder');update_post_meta($id,'_elementor_template_type','wp-page');update_post_meta($id,'_elementor_version',ELEMENTOR_VERSION);update_post_meta($id,'_elementor_data',wp_slash(wp_json_encode($data)));
}
WP_CLI::success('Demo content seeded');
