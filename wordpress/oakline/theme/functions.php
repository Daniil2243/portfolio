<?php
defined('ABSPATH') || exit;
add_action('after_setup_theme',function(){add_theme_support('title-tag');add_theme_support('post-thumbnails');add_theme_support('woocommerce');add_theme_support('responsive-embeds');add_theme_support('align-wide');add_theme_support('editor-styles');add_editor_style('style.css');register_nav_menus(['primary'=>'Primary navigation']);});
add_action('wp_enqueue_scripts',fn()=>wp_enqueue_style('portfolio-demo',get_stylesheet_uri(),[], '1.0.0'));
add_action('wp_head',function(){if(is_singular()){ $desc=wp_strip_all_tags(get_the_excerpt()); if($desc) echo '<meta name="description" content="'.esc_attr(wp_trim_words($desc,24,'')).'">'."\n"; }});
