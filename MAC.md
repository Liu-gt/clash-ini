# FlClash 日常分流（macOS）

本目录的日常入口是 [config-mac.ini](config-mac.ini)，配套脚本是 [flclash-mac.js](flclash-mac.js)。原来的通用入口和严格入口可继续独立使用。日常版允许国内站点与局域网直连，直连的目标能看到本地公网出口。不全局阻断 STUN、TURN、DoT、HTTPDNS 或通话端口。

## 在 FlClash 中使用

1. 将原有转换链接中的 `config` 参数设为下方的文件地址，按查询参数规则进行 URL 编码。保留原节点来源与其他参数。不要把完整订阅地址放进仓库。
2. 下载此目录的 JS，在 FlClash 的脚本管理中导入，把对应订阅的覆写类型设为“脚本”并选择它。关闭全局“覆写 DNS”和“追加系统 DNS”。保留本地 GeoSite 与 GeoIP 数据文件。
3. 使用规则模式。日常按本机网络选择系统代理或 TUN。启用 TUN 时需要确保域名请求也进入内核，特别是 Wi‑Fi 使用路由器作 DNS 时。macOS 上可用 FlClash 的“自动设置系统 DNS”。保持自动路由，劫持 UDP 和 TCP 的 53 端口，关闭严格路由。不要把系统 DNS 永久指向客户端的虚拟地址。
4. 通用延迟测试可用 `https://connectivitycheck.platform.hicloud.com/generate_204`。节点池另用 Google 的 204 页面测试海外可用性。探测结果只代表该目标。

```text
https://raw.githubusercontent.com/Liu-gt/clash-ini/main/config-mac.ini
```

## 路由与更新

- 登录、AI、消息、媒体和游戏按服务域名优先匹配。国内 CDN、常见国内服务以及有大陆 IP 的纯地址连接优先直连。未匹配域名默认走代理，避免在判定未知域名时强制查询本地 DNS。
- 弹性切换只发生在代理节点之间。优先使用地址为 IPv4 的节点，Claude 固定组单独选 IPv4 节点。FlClash 会保存手动选择，业务组的当前选择可能与默认值不同。
- 局域网和联网探测始终直连。“全球直连”可临时切到代理排查国内公网服务。“国内媒体”默认跟随它。
- 直连和代理服务器使用独立的国内解析路径。Fake IP 用于保留域名映射。海外域名需要真实解析时，按 GeoSite 分类通过代理查询 DoH。不要在系统 DNS 中填写 Fake IP 网段。
- 转换时不再并行下载多份外部列表。脚本优先采用完整的日常版域名规则，缺少关键服务时使用内置副本。副本只包含域名策略，无法替代失效的节点或从不可达的服务器获取新节点。
- 修改域名时编辑 INI，运行 `python3 sync-mac.py`，用 `python3 sync-mac.py --check` 确认同步。脚本是本机副本，修改脚本后需重新导入。订阅刷新本身只更新转换结果。

规则维护可参考 [Mihomo 路由规则](https://wiki.metacubex.one/config/rules/)、[DNS](https://wiki.metacubex.one/config/dns/)、[TUN](https://wiki.metacubex.one/config/inbound/tun/) 和 [Telegram 公布的地址段](https://core.telegram.org/resources/cidr.txt)。
