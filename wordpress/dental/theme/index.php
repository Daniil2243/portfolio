<?php
defined('ABSPATH') || exit;
$services=get_posts(['post_type'=>'dent_service','numberposts'=>-1,'orderby'=>'menu_order ID','order'=>'ASC']);
$home=esc_url(home_url('/'));
$detail=is_singular('dent_service');
$price=function($entry){return number_format_i18n((int)get_post_meta($entry->ID,'rub',true),0).' ₽';};
?><!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Линия — демонстрационная стоматология на WordPress. Услуги, цены, специалисты и тестовая запись."><meta name="robots" content="noindex"><?php wp_head();?></head><body <?php body_class();?>>
<?php wp_body_open(); ?>
<header><a class="brand" href="<?= $home ?>">✳ Линия</a><nav><a href="<?= $home ?>#care">Услуги</a><a href="<?= $home ?>#team">Врачи</a><a href="<?= $home ?>#fees">Цены</a></nav><a class="cta" href="#book">Записаться ↗</a></header>
<main>
<?php if($detail): the_post();?>
<section><a href="<?= $home ?>#care">← Все услуги</a><h1><?php the_title();?></h1><p><?php echo esc_html(get_the_excerpt());?></p><?php the_content();?><strong>от <?=esc_html($price(get_post()))?></strong>　<a href="#book">Выбрать время ↓</a></section>
<?php else:?>
<section class="intro"><div><small>СЕМЕЙНАЯ СТОМАТОЛОГИЯ · ДЕМО</small><h1>Знакомство<br>с клиникой</h1><p>Посмотрите, кто ведёт приём, сравните цены и выберите время первого визита.</p><a class="cta" href="#care">Выбрать услугу ↓</a></div><img width="1050" height="850" src="<?=esc_url(get_template_directory_uri().'/office.webp')?>" alt="Светлый кабинет с креслом и рабочим местом стоматолога"></section>
<section id="care"><h2>Услуги</h2><div class="care"><?php foreach($services as $row):?><a href="<?=esc_url(get_permalink($row))?>"><strong><?=esc_html($row->post_title)?> ↗</strong><p><?=esc_html($row->post_excerpt)?></p></a><?php endforeach;?></div></section>
<section id="team"><h2>Врачи</h2><div class="care"><?php foreach([['Анна Орлова','Терапевт','Осмотр и лечение кариеса'],['Марк Левин','Ортодонт','Планирование коррекции прикуса'],['Ирина Белова','Гигиенист','Профессиональная гигиена']] as $doc):?><article><small><?=esc_html($doc[1])?></small><h3><?=esc_html($doc[0])?></h3><?=esc_html($doc[2])?></article><?php endforeach;?></div></section>
<section id="fees"><h2>Цены</h2><?php foreach($services as $row):?><a class="row" href="<?=esc_url(get_permalink($row))?>"><?=esc_html($row->post_title)?><b>от <?=esc_html($price($row))?></b></a><?php endforeach;?></section>
<?php endif;?>
<section id="book"><h2>Пробная запись</h2><p>Демо на вымышленных данных. Заявку можно увидеть в панели WordPress. Визит в клинику не назначается.</p>
<?php $messages=['ok'=>'Заявка сохранена в WordPress.','invalid'=>'Проверьте дату и услугу.','taken'=>'Это время уже занято. Выберите другое.'];if(isset($_GET['visit'])): ?><p role="status"><b><?=esc_html($messages[sanitize_key($_GET['visit'])]??'')?></b></p><?php endif;?>
<form method="post" action="<?=esc_url(admin_url('admin-post.php'))?>"><?php wp_nonce_field('dent_visit','dent_nonce');?><input type="hidden" name="action" value="dent_book">
<label>Услуга<select name="service" required><?php foreach($services as $row):?><option value="<?=absint($row->ID)?>" <?php selected($row->ID,get_queried_object_id());?>><?=esc_html($row->post_title)?></option><?php endforeach;?></select></label>
<label>Пациент<select name="sample"><?php foreach([1,2,3] as $no)echo '<option value="'.$no.'">Демо №'.$no.'</option>';?></select></label>
<label>День<input type="date" name="date" min="<?=esc_attr(wp_date('Y-m-d',strtotime('+1 day')))?>" max="<?=esc_attr(wp_date('Y-m-d',strtotime('+60 days')))?>" required></label>
<label>Время<select name="time"><option>10:00</option><option>13:00</option><option>16:00</option></select></label>
<button class="cta">Сохранить заявку</button></form></section></main>
<footer>Демонстрационный проект · Врачи и цены вымышлены. <?php if(current_user_can('edit_posts')):?><a href="<?=esc_url(admin_url('edit.php?post_type=dent_service'))?>">Редактировать услуги ↗</a><?php endif;?></footer>
<?php wp_footer();?></body></html>
