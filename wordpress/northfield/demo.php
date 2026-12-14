<?php
/** Plugin Name: Portfolio Demo Functionality */
defined('ABSPATH') || exit;
add_action('init', function(){
 foreach (['portfolio_service'=>'Services','portfolio_case'=>'Case studies'] as $type=>$label) {
  register_post_type($type,['label'=>$label,'public'=>true,'show_in_rest'=>true,'has_archive'=>false,'supports'=>['title','editor','excerpt','thumbnail']]);
 }
});
function pd_list($type) {
 $q=new WP_Query(['post_type'=>$type,'posts_per_page'=>12,'post_status'=>'publish']);
 $html='<div class="demo-grid">';
 while($q->have_posts()){ $q->the_post(); $html.='<article><h2><a href="'.esc_url(get_permalink()).'">'.esc_html(get_the_title()).'</a></h2><p>'.esc_html(get_the_excerpt()).'</p></article>'; }
 wp_reset_postdata(); return $html.'</div>';
}
add_shortcode('portfolio_services',fn()=>pd_list('portfolio_service'));
add_shortcode('portfolio_cases',fn()=>pd_list('portfolio_case'));
add_shortcode('portfolio_insights',fn()=>pd_list('post'));
add_action('phpmailer_init',function($m){
 if(wp_get_environment_type()!=='local') return;
 $m->isSMTP(); $m->Host='mailpit'; $m->Port=1025; $m->SMTPAuth=false; $m->SMTPAutoTLS=false; $m->SMTPSecure='';
});
add_shortcode('portfolio_inquiry',function(){
 if(wp_get_environment_type()!=='local') return '<p>Inquiry form disabled in public previews.</p>';
 $status=isset($_GET['inquiry'])?sanitize_key(wp_unslash($_GET['inquiry'])):'';
 ob_start(); ?>
 <?php if($status): ?><p role="status"><?php echo esc_html($status==='sent'?'Demo request delivered to local mail sandbox.':'Request could not be processed. Please check your details.'); ?></p><?php endif; ?>
 <form class="inquiry" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
 <input type="hidden" name="action" value="portfolio_inquiry">
 <input type="hidden" name="return_id" value="<?php echo absint(get_the_ID()); ?>">
 <?php wp_nonce_field('portfolio_inquiry','portfolio_nonce'); ?>
 <label>Name<input name="name" required maxlength="100" autocomplete="name"></label>
 <label>Email<input name="email" type="email" required maxlength="254" autocomplete="email"></label>
 <label>Project details<textarea name="message" required maxlength="2000" rows="5"></textarea></label>
 <div hidden><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
 <button type="submit">Submit demo inquiry</button><p>Use fictional contact details only. Local mail sandbox.</p>
 </form><?php return ob_get_clean();
});
function pd_inquiry(){
 if(wp_get_environment_type()!=='local') wp_die('Disabled',403);
 $return=get_permalink(absint($_POST['return_id']??0))?:home_url('/');
 $status='error'; $nonce=sanitize_text_field(wp_unslash($_POST['portfolio_nonce']??''));
 $name=sanitize_text_field(wp_unslash($_POST['name']??''));
 $email=sanitize_email(wp_unslash($_POST['email']??''));
 $message=sanitize_textarea_field(wp_unslash($_POST['message']??''));
 $key='pd_rate_'.hash('sha256',$_SERVER['REMOTE_ADDR']??'local');
 if(wp_verify_nonce($nonce,'portfolio_inquiry')&&!get_transient($key)&&empty($_POST['website'])&&$name&&is_email($email)&&$message&&strlen($name)<=100&&strlen($email)<=254&&strlen($message)<=2000){
 set_transient($key,1,15);
 $status=wp_mail('demo@example.test','Local demo inquiry',"Name: ".$name."\nEmail: ".$email."\n".$message)?'sent':'error';
 }
 wp_safe_redirect(add_query_arg('inquiry',$status,$return)); exit;
}
add_action('admin_post_portfolio_inquiry','pd_inquiry');
add_action('admin_post_nopriv_portfolio_inquiry','pd_inquiry');
