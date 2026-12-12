const $=id=>document.getElementById(id)
let en=location.search.includes('lang=en'),i=0
const tr=(z,e)=>en?e:z
function set(id,z,e){$(id).textContent=tr(z,e)}
function step(k){
 i=k;let r=tasks[i];set('tag',r[0],['Install','Setup','T1','T2','T3','T4','T5.1','T5.2','T5.3','T5.4','Fallback','Project 1','Project 2','Project 3'][i])
 set('task',r[1],r[2]);set('prompt',r[3],r[4]);set('copy','复制提示词','Copy prompt');set('check','验证　'+r[5],'Check　'+r[6])
 $('prev').disabled=i===0;$('next').disabled=i===tasks.length-1
 Array.from($('list').children).forEach((b,n)=>b.setAttribute('aria-current',n===i))
 if(innerWidth<=740)$('list').scrollLeft=$('list').children[i].offsetLeft-$('list').offsetLeft
}
function render(){
 document.documentElement.lang=en?'en':'zh-CN';set('lang','English','中文');set('inv','WorkBuddy 邀请','WorkBuddy invite');$('inv').href='invite.html'+(en?'?lang=en':'')
 set('hero','用 M10 做一块会打招呼的迎宾牌','Build a greeting sign with the M10')
 set('intro','从点亮屏幕开始，接上摄像头，让行空板在看到人脸时向访客问好。','Start with the screen, then use a USB camera to greet visitors when a face appears.')
 set('start','开始动手 ↓','Start building ↓');set('get','下载 M10 Skill','Download M10 skill');set('demo','模拟有人入镜','Simulate a visitor');set('prep','上课前准备','Before you start')
 $('steps').replaceChildren()
 for(let t of tr(['先复制下方安装提示词，或手动导入 m10-workshop.zip。已有账号可跳过邀请。','Mac 请先看第 2 条连接提示再插 USB。曾断网时，先在终端运行解压目录中的 /bin/bash mac-m10.sh prepare，按提示插板。','T5 将免驱 USB 摄像头接到板上。只让自愿参与者入镜，图像留在板端。'],['Use the installation prompt below or import m10-workshop.zip manually. The invite is optional.','On Mac, read Setup before plugging in USB. If USB broke Wi-Fi before, run /bin/bash mac-m10.sh prepare from the extracted scripts folder first.','For T5 connect a USB camera to the M10. Only film volunteers. Process frames locally.'])){let li=document.createElement('li');li.textContent=t;$('steps').append(li)}
 set('title','选一项任务，复制给 WorkBuddy','Pick a task and copy it into WorkBuddy');set('prev','上一项','Previous');set('next','下一项','Next');set('downloads','带走工作坊资料','Workshop resources');set('kit','离线资料包','Offline kit');set('ppt','双语课件','Slides');set('share','网站二维码','Website QR')
 set('thanks','感谢 mengchangfeng 的 M10 技能为早期课程提供参考。本项目独立编写。人脸检测使用 OpenCV 模型。','Thanks to mengchangfeng for the M10 skill used in earlier workshops. This independent implementation uses an OpenCV cascade.')
 $('list').replaceChildren();tasks.forEach((r,n)=>{let b=document.createElement('button');b.textContent=(en?(n<5?'0'+n:n):r[0])+'  '+r[en?2:1];b.onclick=()=>step(n);$('list').append(b)});step(i)
}
$('lang').onclick=()=>{en=!en;render()};$('prev').onclick=()=>step(i-1);$('next').onclick=()=>step(i+1)
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('prompt').textContent);set('copy','已复制 ✓','Copied ✓')}catch{let r=document.createRange();r.selectNodeContents($('prompt'));getSelection().removeAllRanges();getSelection().addRange(r);set('copy','已选中，请手动复制','Selected. Copy manually.')}}
let timer;$('demo').onclick=()=>{clearTimeout(timer);$('face').textContent='^ ‿ ^';$('greet').textContent='Hello Maker!';timer=setTimeout(()=>{$('face').textContent='• ‿ •';$('greet').textContent='Ready'},2000)};render()
