<?php
if(!defined('WP_CLI')||!WP_CLI) exit;
function pd_page($title,$content,$type='page'){
 $existing=get_page_by_path(sanitize_title($title),OBJECT,$type);
 if($existing)return $existing->ID;
 $id=wp_insert_post(['post_title'=>$title,'post_name'=>sanitize_title($title),'post_content'=>$content,'post_status'=>'publish','post_type'=>$type],true);
 if(is_wp_error($id)) WP_CLI::error($id->get_error_message());
 return $id;
}
$pages=['Home'=>'Thoughtfully selected essentials for your daily routine. Browse our sample collection. [products limit="8" columns="4"]','About'=>'A fictional home and workspace store. No products are sold for real.','Contact'=>'Questions about the demo catalog? [portfolio_inquiry]'];
$menu=wp_get_nav_menu_object('Primary');$mid=$menu?$menu->term_id:wp_create_nav_menu('Primary');
$ids=[];
foreach($pages as $title=>$content){$id=pd_page($title,$content);$ids[$title]=$id;if(!$menu)wp_update_nav_menu_item($mid,0,['menu-item-object-id'=>$id,'menu-item-object'=>'page','menu-item-type'=>'post_type','menu-item-status'=>'publish']);}
set_theme_mod('nav_menu_locations',['primary'=>$mid]);update_option('show_on_front','page');update_option('page_on_front',$ids['Home']);update_option('permalink_structure','/%postname%/');update_option('blog_public',0);
if(!class_exists('WooCommerce')) WP_CLI::error('Install WooCommerce before seeding.');
function pd_product_art($product){
 if($product->get_image_id()) return;
 $file=get_stylesheet_directory().'/product-art/'.sanitize_title($product->get_name()).'.webp';
 if(!is_readable($file)) return;
 require_once ABSPATH.'wp-admin/includes/image.php';
 $copy=wp_upload_bits(basename($file),null,file_get_contents($file));
 if($copy['error']) return;
 $id=wp_insert_attachment(['post_mime_type'=>'image/webp','post_title'=>$product->get_name().' — original concept illustration','post_status'=>'inherit'],$copy['file'],$product->get_id());
 if(is_wp_error($id)||!$id) return;
 update_post_meta($id,'_wp_attachment_image_alt',$product->get_name().' — concept illustration');
 wp_update_attachment_metadata($id,wp_generate_attachment_metadata($id,$copy['file']));
 $product->set_image_id($id);$product->save();
}

update_option('woocommerce_currency','USD');update_option('woocommerce_coming_soon','no');update_option('woocommerce_store_pages_only','no');update_option('woocommerce_enable_reviews','no');update_option('woocommerce_default_country','US:WA');update_option('woocommerce_calc_taxes','yes');update_option('woocommerce_enable_guest_checkout','yes');update_option('woocommerce_enable_myaccount_registration','yes');update_option('woocommerce_enable_coupons','yes');
foreach(['shop'=>'Shop','cart'=>'Cart','checkout'=>'Checkout','myaccount'=>'My Account'] as $slug=>$title){$pid=wc_get_page_id($slug);if($pid<1){$pid=pd_page($title,$slug==='shop'?'':'[woocommerce_'.($slug==='myaccount'?'my_account':$slug).']');update_option('woocommerce_'.$slug.'_page_id',$pid);}if($slug!=='shop')wp_update_post(['ID'=>$pid,'post_content'=>'[woocommerce_'.($slug==='myaccount'?'my_account':$slug).']']);if(!$menu)wp_update_nav_menu_item($mid,0,['menu-item-object-id'=>$pid,'menu-item-object'=>'page','menu-item-type'=>'post_type','menu-item-status'=>'publish']);}
$catalog=[['Desk mat',28,'Workspace'],['Pen tray',18,'Workspace'],['Notebook',14,'Workspace'],['Cable organizer',12,'Workspace'],['Monitor riser',69,'Workspace'],['Book stand',32,'Workspace'],['Ceramic mug',22,'Home'],['Cotton throw',48,'Home'],['Storage basket',36,'Home'],['Coaster set',16,'Home'],['Table lamp',89,'Home'],['Linen cushion',34,'Home'],['Glass carafe',38,'Home'],['Woven placemat',18,'Home'],['Travel pouch',26,'Everyday'],['Reusable bottle',32,'Everyday'],['Weekender tote',58,'Everyday'],['Pocket journal',12,'Everyday'],['Felt laptop sleeve',42,'Workspace'],['Wooden catchall',29,'Home']];
foreach($catalog as $i=>$entry){[$title,$price,$category]=$entry;$sku='NF-'.($i+1);if(wc_get_product_id_by_sku($sku))continue;$term=term_exists($category,'product_cat');if(!$term)$term=wp_insert_term($category,'product_cat');$p=new WC_Product_Simple();$p->set_name($title);$p->set_sku($sku);$p->set_regular_price((string)$price);$p->set_manage_stock(true);$p->set_stock_quantity(15+$i);$p->set_description('Illustrative '.$title.' for the Northfield concept collection. Not available for real purchase.');$p->set_category_ids([(int)$term['term_id']]);$p->save();pd_product_art($p);}
if(!wc_get_product_id_by_sku('NF-VARIABLE-01')){$p=new WC_Product_Variable();$p->set_name('Canvas organizer');$p->set_status('publish');$term=get_term_by('name','Everyday','product_cat');if($term)$p->set_category_ids([$term->term_id]);$p->set_sku('NF-VARIABLE-01');$a=new WC_Product_Attribute();$a->set_name('Color');$a->set_options(['Sand','Charcoal']);$a->set_visible(true);$a->set_variation(true);$p->set_attributes([$a]);$p->set_default_attributes(['color'=>'Sand']);$p->save();foreach(['Sand','Charcoal'] as $color){$v=new WC_Product_Variation();$v->set_parent_id($p->get_id());$v->set_status('publish');$v->set_attributes(['color'=>$color]);$v->set_regular_price('24');$v->set_manage_stock(true);$v->set_stock_quantity(12);$v->save();}WC_Product_Variable::sync($p->get_id());pd_product_art($p);}
if(!wc_get_coupon_id_by_code('DEMO10')){$c=new WC_Coupon();$c->set_code('DEMO10');$c->set_discount_type('percent');$c->set_amount(10);$c->save();}
$zone=new WC_Shipping_Zone(0);$methods=$zone->get_shipping_methods();if(!$methods){$instance=$zone->add_shipping_method('flat_rate');update_option('woocommerce_flat_rate_'.$instance.'_settings',['title'=>'Demo ground shipping','cost'=>'6.00','tax_status'=>'taxable']);}
update_option('woocommerce_cod_settings',['enabled'=>'yes','title'=>'Demo order — no payment','description'=>'Local testing only; no money is collected.','instructions'=>'Fictional order, no fulfillment.']);
foreach(['bacs','cheque','paypal'] as $gateway){$settings=get_option('woocommerce_'.$gateway.'_settings',[]);$settings['enabled']='no';update_option('woocommerce_'.$gateway.'_settings',$settings);}

if(!WC_Tax::get_rates_for_tax_class('')){WC_Tax::_insert_tax_rate(['tax_rate_country'=>'US','tax_rate_state'=>'WA','tax_rate'=>'8.5000','tax_rate_name'=>'Illustrative WA tax','tax_rate_priority'=>1,'tax_rate_compound'=>0,'tax_rate_shipping'=>1,'tax_rate_order'=>1,'tax_rate_class'=>'']);}
WP_CLI::success('Demo content seeded');
