<?php
defined('ABSPATH') || exit;
add_action('after_setup_theme', function(){ add_theme_support('title-tag'); });
add_action('wp_enqueue_scripts', function(){
    wp_enqueue_style('forma-dental', get_stylesheet_uri(), [], '1.1');
});
add_action('init',function(){
    register_post_type('dent_service', ['label'=>'Услуги и цены','public'=>true,'menu_icon'=>'dashicons-list-view','supports'=>['title','editor','excerpt','page-attributes']]);
    register_post_type('dent_visit', ['label'=>'Заявки демо','public'=>false,'show_ui'=>true,'menu_icon'=>'dashicons-calendar-alt','supports'=>['title'],'capabilities'=>['create_posts'=>'do_not_allow'],'map_meta_cap'=>true]);
});
add_action('add_meta_boxes',function(){
    add_meta_box('dent_price','Цена услуги',function($post){
        wp_nonce_field('price_edit','price_nonce');
        echo '<label>Рубли <input required min="0" type="number" name="rub" value="'.esc_attr(get_post_meta($post->ID,'rub',true)).'"></label>';
    },'dent_service','side');
});
add_action('save_post_dent_service',function($id){
    if(!current_user_can('edit_post',$id)||wp_is_post_revision($id)||!isset($_POST['price_nonce'],$_POST['rub'])||!wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['price_nonce'])),'price_edit')) return;
    update_post_meta($id,'rub',absint($_POST['rub']));
});
function dent_seed(){
    if(get_option('dent_sample_v1')) return;
    $services=[
        ['Первичный осмотр',1500,'Знакомство с врачом, осмотр и обсуждение плана визитов.','На приёме можно обсудить цель визита и задать вопросы о стоимости. Диагностические снимки в стоимость не входят.'],
        ['Профессиональная гигиена',5800,'Комплексный уход за зубами за один визит.','Врач уточнит объём процедуры и подберёт средства для домашнего ухода.'],
        ['Лечение кариеса',7200,'Осмотр и восстановление формы зуба.','Цена указана за один зуб. Окончательная смета зависит от объёма восстановления.'],
        ['Консультация ортодонта',2400,'Знакомство с вариантами коррекции прикуса.','Первичная встреча для обсуждения планирования и этапов коррекции. Диагностика оплачивается отдельно.']
    ];
    foreach($services as $i=>$row){
        $id=wp_insert_post(['post_type'=>'dent_service','post_status'=>'publish','post_title'=>$row[0],'post_excerpt'=>$row[2],'post_content'=>$row[3],'menu_order'=>$i]);
        if($id)update_post_meta($id,'rub',$row[1]);
    }
    update_option('dent_sample_v1',1);
}
add_action('after_switch_theme','dent_seed');
function dent_book(){
    check_admin_referer('dent_visit','dent_nonce');
    $id=absint($_POST['service']??0);
    $date=sanitize_text_field(wp_unslash($_POST['date']??''));
    $time=sanitize_text_field(wp_unslash($_POST['time']??''));
    $who=absint($_POST['sample']??0);
    $day=DateTimeImmutable::createFromFormat('!Y-m-d',$date,wp_timezone());
    $valid=$day && $day->format('Y-m-d')===$date && $date>wp_date('Y-m-d') && $date<=wp_date('Y-m-d',strtotime('+60 days'))
        && in_array($time,['10:00','13:00','16:00'],true) && in_array($who,[1,2,3],true)
        && get_post_type($id)==='dent_service' && get_post_status($id)==='publish';
    $status='invalid';
    if($valid){
        $slot='dent_slot_'.$id.'_'.$date.'_'.$time;
        if(!add_option($slot,1,'',false)) $status='taken';
        else {
            $visit=wp_insert_post(['post_type'=>'dent_visit','post_status'=>'private','post_title'=>$date.' · '.$time.' · '.get_the_title($id).' · Демо №'.$who]);
            if($visit)$status='ok'; else delete_option($slot);
        }
    }
    wp_safe_redirect(add_query_arg('visit',$status,home_url('/')).'#book');exit;
}
add_action('admin_post_dent_book','dent_book');
add_action('admin_post_nopriv_dent_book','dent_book');
