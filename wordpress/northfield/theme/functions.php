<?php
defined('ABSPATH') || exit;
add_action('after_setup_theme',function(){add_theme_support('title-tag');add_theme_support('post-thumbnails');add_theme_support('woocommerce');add_theme_support('responsive-embeds');add_theme_support('align-wide');add_theme_support('editor-styles');add_editor_style('style.css');register_nav_menus(['primary'=>'Primary navigation']);});
add_action('wp_enqueue_scripts',fn()=>wp_enqueue_style('portfolio-demo',get_stylesheet_uri(),[], '1.0.0'));
add_action('wp_head',function(){if(is_singular()){ $desc=wp_strip_all_tags(get_the_excerpt()); if($desc) echo '<meta name="description" content="'.esc_attr(wp_trim_words($desc,24,'')).'">'."\n"; }});

add_action('woocommerce_before_shop_loop',function(){
 if(!is_shop()&&!is_product_taxonomy())return;
 echo '<form class="catalog-filter" method="get" action="'.esc_url(wc_get_page_permalink('shop')).'"><label>Search products<input type="search" name="s" value="'.esc_attr(get_search_query()).'"></label><input type="hidden" name="post_type" value="product"><label>Category';
 wp_dropdown_categories(['taxonomy'=>'product_cat','name'=>'product_cat','value_field'=>'slug','show_option_all'=>'All categories','selected'=>sanitize_text_field(wp_unslash($_GET['product_cat']??'')),'hide_empty'=>true]);
 echo '</label><label>Minimum price<input type="number" min="0" name="min_price" value="'.esc_attr(sanitize_text_field(wp_unslash($_GET['min_price']??''))).'"></label><label>Maximum price<input type="number" min="0" name="max_price" value="'.esc_attr(sanitize_text_field(wp_unslash($_GET['max_price']??''))).'"></label><button type="submit">Filter</button></form>';
},15);
