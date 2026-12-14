/**
 * A disposable local WordPress Playground alternative to Docker Compose.
 * Requires Node.js, npm, curl and unzip. Install @wp-playground/cli first.
 * Usage: node tools/playground-local.mjs oakline
 * Never expose the local auto-login server to the public internet.
 */
import {mkdtempSync,mkdirSync,copyFileSync,readFileSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {spawnSync} from 'node:child_process';
const definitions={oakline:['Oakline Home Services',9401,null],northfield:['Northfield Supply',9402,'woocommerce'],harbor:['Harbor Digital Studio',9403,'elementor']};
const key=process.argv[2];if(!definitions[key])throw Error('Choose oakline, northfield or harbor.');
const [title,port,plugin]=definitions[key],source=resolve('wordpress',key),work=mkdtempSync(join(tmpdir(),'portfolio-playground-'));
const mu=join(work,'mu-plugins'),plugins=join(work,'plugins');mkdirSync(mu);mkdirSync(plugins);copyFileSync(join(source,'demo.php'),join(mu,'portfolio-demo.php'));
function cmd(bin,args){const r=spawnSync(bin,args,{stdio:'inherit'});if(r.status!==0)throw Error(bin+' failed');}
if(plugin){const zip=join(work,plugin+'.zip');cmd('curl',['-fL','https://downloads.wordpress.org/plugin/'+plugin+'.latest-stable.zip','-o',zip]);cmd('unzip',['-q',zip,'-d',plugins]);}
const seed=readFileSync(join(source,'seed.php'),'utf8').replace(/^<\?php\s*/,'').replace("if(!defined('WP_CLI')||!WP_CLI) exit;",'');
let code="<?php class WP_CLI { static function error($m){throw new Exception($m);} static function success($m){echo $m;} } require '/wordpress/wp-load.php'; require_once ABSPATH.'wp-admin/includes/plugin.php'; wp_set_current_user(1); update_option('blogname',"+JSON.stringify(title)+"); switch_theme('portfolio-demo');";
if(plugin){code+=" $result=activate_plugin("+JSON.stringify(plugin+'/'+plugin+'.php')+"); if(is_wp_error($result)) throw new Exception($result->get_error_message());";}
if(key==='northfield')code+=' WC_Install::install(); ';
code+=seed+'\nflush_rewrite_rules();';
const blueprint=join(work,'blueprint.json');writeFileSync(blueprint,JSON.stringify({steps:[{step:'runPHP',code}]}));
console.log('Disposable local demo at http://127.0.0.1:'+port+'; do not expose it publicly.');
cmd('npx',['--no-install','wp-playground-cli','server','--port',String(port),'--workers','2','--login','--define','WP_ENVIRONMENT_TYPE','local','--mount',join(source,'theme')+':/wordpress/wp-content/themes/portfolio-demo','--mount',mu+':/wordpress/wp-content/mu-plugins','--mount',plugins+':/wordpress/wp-content/plugins','--blueprint',blueprint]);
