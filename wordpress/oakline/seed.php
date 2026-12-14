<?php
if(!defined('WP_CLI')||!WP_CLI) exit;
function pd_page($title,$content,$type='page'){
 $existing=get_page_by_path(sanitize_title($title),OBJECT,$type);
 if($existing)return $existing->ID;
 $id=wp_insert_post(['post_title'=>$title,'post_name'=>sanitize_title($title),'post_content'=>$content,'post_status'=>'publish','post_type'=>$type],true);
 if(is_wp_error($id)) WP_CLI::error($id->get_error_message());
 return $id;
}
$pages=['Home'=>'From small repairs to seasonal maintenance, explore our fictional home service offerings.','Services'=>'Explore home repair, painting and maintenance. [portfolio_services]','Service Areas'=>'Illustrative service area: Portland metro. This is a fictional business.','About'=>'A concept for a locally owned home maintenance company.','FAQ'=>'<h2>How do quotes work?</h2><p>Submit the scope of your project. This demo sends only to a local mail sandbox.</p><h2>What work is covered?</h2><p>General home repairs, painting and maintenance.</p>','Contact'=>'Request a free quote. [portfolio_inquiry]'];
$menu=wp_get_nav_menu_object('Primary');$mid=$menu?$menu->term_id:wp_create_nav_menu('Primary');
$ids=[];
foreach($pages as $title=>$content){$id=pd_page($title,$content);$ids[$title]=$id;if(!$menu)wp_update_nav_menu_item($mid,0,['menu-item-object-id'=>$id,'menu-item-object'=>'page','menu-item-type'=>'post_type','menu-item-status'=>'publish']);}
set_theme_mod('nav_menu_locations',['primary'=>$mid]);update_option('show_on_front','page');update_option('page_on_front',$ids['Home']);update_option('permalink_structure','/%postname%/');update_option('blog_public',0);
foreach(['Small home repairs'=>'Door adjustments, drywall patching and fixture updates.','Interior painting'=>'Surface preparation and room painting.','Seasonal maintenance'=>'Routine upkeep and seasonal checklists.'] as $title=>$description)pd_page($title,'<p>'.$description.'</p>[portfolio_inquiry]','portfolio_service');
WP_CLI::success('Demo content seeded');
