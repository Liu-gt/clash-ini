// FlClash macOS 日常覆写。入口为 main(config)，无外部请求。
// 订阅转换成功时使用 config-mac.ini 的域名规则。转换结果不完整时使用内置副本。
// 更新内置副本可运行 python3 sync-mac.py。TUN 和系统代理开关由 FlClash 管理。
function main(config) {
  const pool = '🚀 代理节点', domestic = '🎯 全球直连', claude = '🔒 Claude 固定';
  const siri = '🍏 Siri｜Apple AI', google = '📢 谷歌服务', ai = '🤖 AI｜奈飞';
  const video = '🎥 国外媒体', telegram = '📲 电报消息', world = '✈️ 国外常规';
  const game = '🎮 游戏平台', speed = '📡 IP｜测速', ms = 'Ⓜ️ 微软服务';
  const apple = '🍎 苹果服务', cnMedia = '📺 国内媒体', other = '🐟 漏网之鱼';
  const direct = 'DIRECT';
  const nodes = Array.isArray(config.proxies) ? config.proxies.filter(p => p && p.name && p.server) : [];
  if (!nodes.length) return config;
  const is4 = p => /^([0-9]{1,3}\.){3}[0-9]{1,3}$/.test(p.server);
  const is6 = p => String(p.server).indexOf(':') >= 0;
  const order = p => is4(p) ? 0 : (is6(p) ? 2 : 1);
  const names = nodes.slice().sort((a,b) => order(a) - order(b)).map(p => p.name);
  const fixed = nodes.filter(is4).map(p => p.name);
  const select = (name,proxies) => ({name, type:'select', proxies});
  const groups = [
    {name:pool, type:'fallback', proxies:names, url:'https://www.gstatic.com/generate_204',
     interval:180, timeout:5500, lazy:false, 'max-failed-times':2},
    select(domestic, [direct,pool]), select(claude, fixed.length ? fixed : [pool]),
    ...[siri,google,ai,video,telegram,world,game,speed].map(k => select(k,[pool,direct])),
    select(ms,[direct,pool]), select(apple,[direct,pool]),
    select(cnMedia,[domestic,direct,pool]), select(other,[pool,direct])
  ];
  config['proxy-groups'] = groups;
  // BEGIN INLINE SNAPSHOT
  const backup = [
    "DOMAIN-SUFFIX,localhost,DIRECT",
    "DOMAIN-SUFFIX,local,DIRECT",
    "DOMAIN-SUFFIX,lan,DIRECT",
    "DOMAIN-SUFFIX,home.arpa,DIRECT",
    "DOMAIN-SUFFIX,ts.net,DIRECT",
    "DOMAIN,captive.apple.com,DIRECT",
    "DOMAIN,connectivitycheck.platform.hicloud.com,DIRECT",
    "DOMAIN,connectivitycheck.gstatic.com,DIRECT",
    "DOMAIN,connectivitycheck.android.com,DIRECT",
    "DOMAIN,detectportal.firefox.com,DIRECT",
    "DOMAIN-SUFFIX,msftconnecttest.com,DIRECT",
    "DOMAIN-SUFFIX,msftncsi.com,DIRECT",
    "DOMAIN-SUFFIX,anthropic.com,🔒 Claude 固定",
    "DOMAIN-SUFFIX,claude.ai,🔒 Claude 固定",
    "DOMAIN-SUFFIX,claude.com,🔒 Claude 固定",
    "DOMAIN-SUFFIX,claudeusercontent.com,🔒 Claude 固定",
    "DOMAIN-SUFFIX,claudeassets.com,🔒 Claude 固定",
    "DOMAIN-SUFFIX,claudeplugins.com,🔒 Claude 固定",
    "DOMAIN,guzzoni.apple.com,🍏 Siri｜Apple AI",
    "DOMAIN-SUFFIX,smoot.apple.com,🍏 Siri｜Apple AI",
    "DOMAIN-SUFFIX,siri.apple.com,🍏 Siri｜Apple AI",
    "DOMAIN-SUFFIX,apple-relay.apple.com,🍏 Siri｜Apple AI",
    "DOMAIN,apple-relay.cloudflare.com,🍏 Siri｜Apple AI",
    "DOMAIN,apple-relay.fastly-edge.com,🍏 Siri｜Apple AI",
    "DOMAIN,cp4.cloudflare.com,🍏 Siri｜Apple AI",
    "DOMAIN,apple-relay.mask.apple-dns.net,🍏 Siri｜Apple AI",
    "DOMAIN,apple-relay.akamaized.net,🍏 Siri｜Apple AI",
    "DOMAIN,mask.icloud.com,🍏 Siri｜Apple AI",
    "DOMAIN,mask-api.icloud.com,🍏 Siri｜Apple AI",
    "DOMAIN,mask-h2.icloud.com,🍏 Siri｜Apple AI",
    "DOMAIN,mask.apple-dns.net,🍏 Siri｜Apple AI",
    "DOMAIN,mask-t.apple-dns.net,🍏 Siri｜Apple AI",
    "DOMAIN,mask-api.fe.apple-dns.net,🍏 Siri｜Apple AI",
    "DOMAIN-SUFFIX,openai.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,chatgpt.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,oaistatic.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,oaiusercontent.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,openaiapi-site.azureedge.net,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,sora.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,chat.com,🤖 AI｜奈飞",
    "DOMAIN,chatgpt.livekit.cloud,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,turn.livekit.cloud,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,perplexity.ai,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,poe.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,x.ai,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,grok.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,cursor.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,cursor.sh,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,netflix.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,netflix.net,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,nflxvideo.net,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,nflximg.net,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,nflximg.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,nflxso.net,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,nflxext.com,🤖 AI｜奈飞",
    "DOMAIN-SUFFIX,t.me,📲 电报消息",
    "DOMAIN-SUFFIX,telegram.org,📲 电报消息",
    "DOMAIN-SUFFIX,telegram.me,📲 电报消息",
    "DOMAIN-SUFFIX,telegram.dog,📲 电报消息",
    "DOMAIN-SUFFIX,telegram-cdn.org,📲 电报消息",
    "DOMAIN-SUFFIX,telegra.ph,📲 电报消息",
    "DOMAIN-SUFFIX,telesco.pe,📲 电报消息",
    "DOMAIN-SUFFIX,youtube.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,youtu.be,🎥 国外媒体",
    "DOMAIN-SUFFIX,youtube-nocookie.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,googlevideo.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,ytimg.com,🎥 国外媒体",
    "DOMAIN,youtubei.googleapis.com,🎥 国外媒体",
    "DOMAIN,youtube.googleapis.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,spotify.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,scdn.co,🎥 国外媒体",
    "DOMAIN-SUFFIX,spotifycdn.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,twitch.tv,🎥 国外媒体",
    "DOMAIN-SUFFIX,ttvnw.net,🎥 国外媒体",
    "DOMAIN-SUFFIX,tiktok.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,tiktokcdn.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,tiktokv.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,disneyplus.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,hulu.com,🎥 国外媒体",
    "DOMAIN-SUFFIX,github.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,github.io,✈️ 国外常规",
    "DOMAIN-SUFFIX,githubassets.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,githubusercontent.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,githubcopilot.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,github.dev,✈️ 国外常规",
    "DOMAIN-SUFFIX,ghcr.io,✈️ 国外常规",
    "DOMAIN-SUFFIX,gitlab.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,docker.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,docker.io,✈️ 国外常规",
    "DOMAIN-SUFFIX,huggingface.co,✈️ 国外常规",
    "DOMAIN-SUFFIX,discord.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,discord.gg,✈️ 国外常规",
    "DOMAIN-SUFFIX,discordapp.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,discordapp.net,✈️ 国外常规",
    "DOMAIN-SUFFIX,whatsapp.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,whatsapp.net,✈️ 国外常规",
    "DOMAIN-SUFFIX,x.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,t.co,✈️ 国外常规",
    "DOMAIN-SUFFIX,twitter.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,twimg.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,instagram.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,facebook.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,reddit.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,redd.it,✈️ 国外常规",
    "DOMAIN-SUFFIX,wikipedia.org,✈️ 国外常规",
    "DOMAIN-SUFFIX,wikimedia.org,✈️ 国外常规",
    "DOMAIN,challenges.cloudflare.com,✈️ 国外常规",
    "DOMAIN-SUFFIX,apple.com.cn,🎯 全球直连",
    "DOMAIN,swcdn.apple.com,🎯 全球直连",
    "DOMAIN,swdownload.apple.com,🎯 全球直连",
    "DOMAIN,swscan.apple.com,🎯 全球直连",
    "DOMAIN,appldnld.apple.com,🎯 全球直连",
    "DOMAIN-SUFFIX,push.apple.com,🎯 全球直连",
    "DOMAIN-SUFFIX,dl.delivery.mp.microsoft.com,🎯 全球直连",
    "DOMAIN-SUFFIX,icloud.com.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,icloud.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,cdn-apple.com.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,apple-dns.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,windowsupdate.com,🎯 全球直连",
    "DOMAIN-SUFFIX,office365.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,partner.microsoftonline.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,azure.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,steamchina.com,🎯 全球直连",
    "DOMAIN-SUFFIX,steamcontent.com,🎯 全球直连",
    "DOMAIN-SUFFIX,steamcdn-a.akamaihd.net,🎯 全球直连",
    "DOMAIN-SUFFIX,gstatic.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,googleapis.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,google.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,google.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,google.com.hk,📢 谷歌服务",
    "DOMAIN-SUFFIX,googleapis.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,googleusercontent.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,gstatic.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,gmail.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,google.dev,📢 谷歌服务",
    "DOMAIN-SUFFIX,google,📢 谷歌服务",
    "DOMAIN-SUFFIX,googlesyndication.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,googleadservices.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,googleapis.dev,📢 谷歌服务",
    "DOMAIN-SUFFIX,googlezip.net,📢 谷歌服务",
    "DOMAIN-SUFFIX,ggpht.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,gvt1.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,gvt2.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,1e100.net,📢 谷歌服务",
    "DOMAIN-SUFFIX,googletagmanager.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,google-analytics.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,deepmind.com,📢 谷歌服务",
    "DOMAIN-SUFFIX,steamcommunity.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,steampowered.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,steamstatic.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,steamgames.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,steamserver.net,🎮 游戏平台",
    "DOMAIN-SUFFIX,epicgames.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,epicgames.dev,🎮 游戏平台",
    "DOMAIN-SUFFIX,battle.net,🎮 游戏平台",
    "DOMAIN-SUFFIX,blizzard.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,riotgames.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,xbox.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,xboxlive.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,playstation.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,playstation.net,🎮 游戏平台",
    "DOMAIN-SUFFIX,nintendo.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,nintendo.net,🎮 游戏平台",
    "DOMAIN-SUFFIX,ea.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,ubisoft.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,hoyoverse.com,🎮 游戏平台",
    "DOMAIN-SUFFIX,bilibili.com,📺 国内媒体",
    "DOMAIN-SUFFIX,biliapi.net,📺 国内媒体",
    "DOMAIN-SUFFIX,biliapi.com,📺 国内媒体",
    "DOMAIN-SUFFIX,hdslb.com,📺 国内媒体",
    "DOMAIN-SUFFIX,bilivideo.com,📺 国内媒体",
    "DOMAIN-SUFFIX,bilivideo.cn,📺 国内媒体",
    "DOMAIN-SUFFIX,b23.tv,📺 国内媒体",
    "DOMAIN-SUFFIX,iqiyi.com,📺 国内媒体",
    "DOMAIN-SUFFIX,qiyi.com,📺 国内媒体",
    "DOMAIN-SUFFIX,iqiyipic.com,📺 国内媒体",
    "DOMAIN-SUFFIX,youku.com,📺 国内媒体",
    "DOMAIN-SUFFIX,ykimg.com,📺 国内媒体",
    "DOMAIN-SUFFIX,music.163.com,📺 国内媒体",
    "DOMAIN-SUFFIX,music.126.net,📺 国内媒体",
    "DOMAIN-SUFFIX,v.qq.com,📺 国内媒体",
    "DOMAIN-SUFFIX,y.qq.com,📺 国内媒体",
    "DOMAIN-SUFFIX,video.qq.com,📺 国内媒体",
    "DOMAIN-SUFFIX,douyin.com,📺 国内媒体",
    "DOMAIN-SUFFIX,douyinvod.com,📺 国内媒体",
    "DOMAIN-SUFFIX,douyincdn.com,📺 国内媒体",
    "DOMAIN-SUFFIX,douyinstatic.com,📺 国内媒体",
    "DOMAIN-SUFFIX,kuaishou.com,📺 国内媒体",
    "DOMAIN-SUFFIX,mgtv.com,📺 国内媒体",
    "DOMAIN-SUFFIX,speedtest.net,📡 IP｜测速",
    "DOMAIN-SUFFIX,speedtest.org,📡 IP｜测速",
    "DOMAIN-SUFFIX,ooklaserver.net,📡 IP｜测速",
    "DOMAIN-SUFFIX,fast.com,📡 IP｜测速",
    "DOMAIN-SUFFIX,ipinfo.io,📡 IP｜测速",
    "DOMAIN-SUFFIX,ipapi.co,📡 IP｜测速",
    "DOMAIN-SUFFIX,ip.sb,📡 IP｜测速",
    "DOMAIN-SUFFIX,ipify.org,📡 IP｜测速",
    "DOMAIN-SUFFIX,ip-api.com,📡 IP｜测速",
    "DOMAIN-SUFFIX,ipwho.is,📡 IP｜测速",
    "DOMAIN-SUFFIX,ident.me,📡 IP｜测速",
    "DOMAIN-SUFFIX,myip.com,📡 IP｜测速",
    "DOMAIN-SUFFIX,ipleak.net,📡 IP｜测速",
    "DOMAIN-SUFFIX,browserleaks.com,📡 IP｜测速",
    "DOMAIN-SUFFIX,test-ipv6.com,📡 IP｜测速",
    "DOMAIN-SUFFIX,microsoft.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,microsoftonline.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,microsoft365.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,office.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,office.net,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,office365.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,live.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,msftauth.net,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,msauth.net,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,onedrive.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,sharepoint.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,outlook.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,bing.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,visualstudio.com,Ⓜ️ 微软服务",
    "DOMAIN-SUFFIX,apple.com,🍎 苹果服务",
    "DOMAIN-SUFFIX,icloud.com,🍎 苹果服务",
    "DOMAIN-SUFFIX,icloud.net,🍎 苹果服务",
    "DOMAIN-SUFFIX,mzstatic.com,🍎 苹果服务",
    "DOMAIN-SUFFIX,cdn-apple.com,🍎 苹果服务",
    "DOMAIN-SUFFIX,apple-dns.net,🍎 苹果服务",
    "DOMAIN-SUFFIX,apple-cloudkit.com,🍎 苹果服务",
    "DOMAIN-SUFFIX,apple.co,🍎 苹果服务",
    "DOMAIN-SUFFIX,aaplimg.com,🍎 苹果服务",
    "DOMAIN-SUFFIX,me.com,🍎 苹果服务",
    "DOMAIN-SUFFIX,qq.com,🎯 全球直连",
    "DOMAIN-SUFFIX,qqmail.com,🎯 全球直连",
    "DOMAIN-SUFFIX,weixin.com,🎯 全球直连",
    "DOMAIN-SUFFIX,wechatpay.com,🎯 全球直连",
    "DOMAIN-SUFFIX,wechatpay.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,wechat.com,🎯 全球直连",
    "DOMAIN-SUFFIX,wechatapp.com,🎯 全球直连",
    "DOMAIN-SUFFIX,weixinbridge.com,🎯 全球直连",
    "DOMAIN-SUFFIX,servicewechat.com,🎯 全球直连",
    "DOMAIN-SUFFIX,qpic.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,qlogo.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,gtimg.com,🎯 全球直连",
    "DOMAIN-SUFFIX,gtimg.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,tencent.com,🎯 全球直连",
    "DOMAIN-SUFFIX,tenpay.com,🎯 全球直连",
    "DOMAIN-SUFFIX,myqcloud.com,🎯 全球直连",
    "DOMAIN-SUFFIX,baidu.com,🎯 全球直连",
    "DOMAIN-SUFFIX,bdstatic.com,🎯 全球直连",
    "DOMAIN-SUFFIX,baidubce.com,🎯 全球直连",
    "DOMAIN-SUFFIX,taobao.com,🎯 全球直连",
    "DOMAIN-SUFFIX,tmall.com,🎯 全球直连",
    "DOMAIN-SUFFIX,alipay.com,🎯 全球直连",
    "DOMAIN-SUFFIX,alicdn.com,🎯 全球直连",
    "DOMAIN-SUFFIX,aliyun.com,🎯 全球直连",
    "DOMAIN-SUFFIX,aliyuncs.com,🎯 全球直连",
    "DOMAIN-SUFFIX,alidns.com,🎯 全球直连",
    "DOMAIN-SUFFIX,doh.pub,🎯 全球直连",
    "DOMAIN-SUFFIX,jd.com,🎯 全球直连",
    "DOMAIN-SUFFIX,360buyimg.com,🎯 全球直连",
    "DOMAIN-SUFFIX,zhihu.com,🎯 全球直连",
    "DOMAIN-SUFFIX,zhimg.com,🎯 全球直连",
    "DOMAIN-SUFFIX,xiaohongshu.com,🎯 全球直连",
    "DOMAIN-SUFFIX,xhscdn.com,🎯 全球直连",
    "DOMAIN-SUFFIX,xhslink.com,🎯 全球直连",
    "DOMAIN-SUFFIX,163.com,🎯 全球直连",
    "DOMAIN-SUFFIX,126.com,🎯 全球直连",
    "DOMAIN-SUFFIX,netease.com,🎯 全球直连",
    "DOMAIN-SUFFIX,weibo.com,🎯 全球直连",
    "DOMAIN-SUFFIX,sinaimg.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,meituan.com,🎯 全球直连",
    "DOMAIN-SUFFIX,dianping.com,🎯 全球直连",
    "DOMAIN-SUFFIX,amap.com,🎯 全球直连",
    "DOMAIN-SUFFIX,autonavi.com,🎯 全球直连",
    "DOMAIN-SUFFIX,huawei.com,🎯 全球直连",
    "DOMAIN-SUFFIX,hicloud.com,🎯 全球直连",
    "DOMAIN-SUFFIX,huaweicloud.com,🎯 全球直连",
    "DOMAIN-SUFFIX,huawei.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,dbankcloud.com,🎯 全球直连",
    "DOMAIN-SUFFIX,dbankcdn.com,🎯 全球直连",
    "DOMAIN-SUFFIX,vmall.com,🎯 全球直连",
    "DOMAIN-SUFFIX,mi.com,🎯 全球直连",
    "DOMAIN-SUFFIX,xiaomi.com,🎯 全球直连",
    "DOMAIN-SUFFIX,deepseek.com,🎯 全球直连",
    "DOMAIN-SUFFIX,doubao.com,🎯 全球直连",
    "DOMAIN-SUFFIX,moonshot.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,kimi.com,🎯 全球直连",
    "DOMAIN-SUFFIX,bigmodel.cn,🎯 全球直连",
    "DOMAIN-SUFFIX,qwen.ai,🎯 全球直连",
    "DOMAIN-SUFFIX,csdn.net,🎯 全球直连",
    "DOMAIN-SUFFIX,gitee.com,🎯 全球直连",
    "DOMAIN-SUFFIX,npmmirror.com,🎯 全球直连",
    "DOMAIN-SUFFIX,mihoyo.com,🎯 全球直连",
    "DOMAIN-SUFFIX,cn,🎯 全球直连"
  ];
  // END INLINE SNAPSHOT
  const allowed = groups.map(g => g.name).concat([direct]);
  const incoming = (config.rules || []).filter(r => {
    if (typeof r !== 'string') return false;
    const p = r.split(',');
    return p.length === 3 && ['DOMAIN','DOMAIN-SUFFIX'].indexOf(p[0]) >= 0 && allowed.indexOf(p[2]) >= 0;
  });
  const required = [
    'DOMAIN-SUFFIX,claude.ai,'+claude, 'DOMAIN,guzzoni.apple.com,'+siri,
    'DOMAIN-SUFFIX,chatgpt.com,'+ai, 'DOMAIN-SUFFIX,google.com,'+google,
    'DOMAIN-SUFFIX,github.com,'+world, 'DOMAIN-SUFFIX,qq.com,'+domestic,
    'DOMAIN-SUFFIX,bilibili.com,'+cnMedia, 'DOMAIN-SUFFIX,t.me,'+telegram,
    'DOMAIN-SUFFIX,youtube.com,'+video, 'DOMAIN-SUFFIX,apple.com,'+apple,
    'DOMAIN-SUFFIX,microsoft.com,'+ms, 'DOMAIN-SUFFIX,steamcommunity.com,'+game,
    'DOMAIN-SUFFIX,ipinfo.io,'+speed, 'DOMAIN-SUFFIX,home.arpa,DIRECT'
  ];
  const complete = incoming.length >= Math.floor(backup.length*0.9) &&
    required.every(rule => incoming.indexOf(rule) >= 0);
  const domains = complete ? incoming : backup;
  // 私网 IP 的规则不得强制域名提前解析。198.18.0.0/16 留给 Fake IP。
  const private4 = ['0.0.0.0/8','10.0.0.0/8','100.64.0.0/10','127.0.0.0/8',
    '169.254.0.0/16','172.16.0.0/12','192.168.0.0/16','224.0.0.0/4','255.255.255.255/32'];
  const private6 = ['::1/128','fc00::/7','fe80::/10','ff00::/8'];
  const rules = private4.map(ip => 'IP-CIDR,'+ip+',DIRECT,no-resolve')
    .concat(private6.map(ip => 'IP-CIDR6,'+ip+',DIRECT,no-resolve'));
  rules.push('GEOSITE,private,DIRECT');
  domains.forEach(r => { if (r.indexOf('DOMAIN-SUFFIX,cn,') !== 0) rules.push(r); });
  // 服务域名优先，再用随内核提供的本地数据库补充匹配。显式域名优先于地理分类。
  const geo = (tag,target) => rules.push('GEOSITE,'+tag+','+target);
  geo('anthropic',claude); geo('apple-intelligence',siri); geo('openai',ai); geo('netflix',ai);
  geo('telegram',telegram); geo('github',world); geo('discord',world);
  geo('youtube',video); geo('spotify',video); geo('tiktok',video); geo('google',google);
  geo('category-media-cn',cnMedia); geo('category-games-cn',domestic);
  geo('category-games-!cn',game); geo('microsoft',ms); geo('apple',apple);
  geo('speedtest',speed); geo('category-ai-!cn',ai);
  rules.push('DOMAIN-SUFFIX,cn,'+domestic);
  geo('cn',domestic); geo('geolocation-!cn',world);
  // IP 直连或没有域名信息的连接仍可按地址分流，不为未命中域名强制做本地解析。
  // https://core.telegram.org/resources/cidr.txt
  const tg4 = ['91.108.56.0/22','91.108.4.0/22','91.108.8.0/22','91.108.16.0/22','91.108.12.0/22',
    '149.154.160.0/20','91.105.192.0/23','91.108.20.0/22','185.76.151.0/24'];
  const tg6 = ['2001:b28:f23d::/48','2001:b28:f23f::/48','2001:67c:4e8::/48','2001:b28:f23c::/48','2a0a:f280::/32'];
  tg4.forEach(ip => rules.push('IP-CIDR,'+ip+','+telegram+',no-resolve'));
  tg6.forEach(ip => rules.push('IP-CIDR6,'+ip+','+telegram+',no-resolve'));
  rules.push('GEOIP,CN,'+domestic+',no-resolve','MATCH,'+other);
  config.rules = rules;
  const cnDNS = ['223.5.5.5','119.29.29.29'];
  config.dns = {
    enable:true, listen:'', ipv6:false, 'prefer-h3':false, 'use-hosts':true, 'use-system-hosts':true,
    'enhanced-mode':'fake-ip', 'fake-ip-range':'198.18.0.1/16',
    'fake-ip-filter':['localhost','+.local','+.lan','+.home.arpa','+.ts.net','+.in-addr.arpa','+.ip6.arpa',
      'time.*.com','time.apple.com','+.ntp.org','+.pool.ntp.org','+.msftconnecttest.com','+.msftncsi.com',
      'captive.apple.com','connectivitycheck.gstatic.com','connectivitycheck.platform.hicloud.com','localhost.ptlogin2.qq.com'],
    'respect-rules':false, 'default-nameserver':cnDNS, 'proxy-server-nameserver':cnDNS,
    'direct-nameserver':cnDNS, 'direct-nameserver-follow-policy':false, nameserver:cnDNS,
    'nameserver-policy':{
      '+.ts.net':'100.100.100.100',
      'geosite:geolocation-!cn':['https://1.1.1.1/dns-query#'+pool,'https://8.8.8.8/dns-query#'+pool]
    }, fallback:[]
  };
  config.sniffer = {
    enable:true, 'force-dns-mapping':true, 'parse-pure-ip':true, 'override-destination':true,
    'skip-domain':['+.local','+.lan','+.home.arpa','+.ts.net','+.push.apple.com','Mijia Cloud'],
    'skip-dst-address':private4.concat(private6),
    sniff:{HTTP:{ports:[80,'8080-8880']}, TLS:{ports:[443,8443]}, QUIC:{ports:[443,8443]}}
  };
  config.tun = Object.assign({},config.tun || {},{
    'auto-detect-interface':true, 'strict-route':false, mtu:1500,
    'route-exclude-address':['10.0.0.0/8','100.64.0.0/10','169.254.0.0/16','172.16.0.0/12','192.168.0.0/16','fc00::/7','fe80::/10']
  });
  config['allow-lan']=false;
  config['external-controller']='';
  return config;
}
