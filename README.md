<img src="public/icon-192.png" alt="Mailflare" width="96" />

# Mailflare

用自己的域名收发邮件，在一个工作区里管理邮箱、日历、预约和文件。Mailflare 可以部署到 Cloudflare Workers、Vercel 或 Docker。本自托管 fork 默认启用 Team 功能，包括品牌定制、账户管理、无限席位、共享邮箱和邮件转发。

[项目功能](#项目功能) · [Cloudflare Workers 部署](#cloudflare-workers-部署) · [Vercel 部署](#vercel-部署) · [Docker 与本地开发](#docker-与本地开发)

[![部署到 Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/zhusun2024/mailflare)
[![部署到 Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzhusun2024%2Fmailflare&env=CRON_SECRET&envDescription=Cron%20authentication%20secret)

本项目源自 [hieunc229/mailflare](https://github.com/hieunc229/mailflare)。托管服务见 [Mailflare Cloud](https://mailflare.co?ref=github)。

## 界面截图

<table>
  <tr>
    <td align="center"><img src="screenshots/1.png" alt="收件箱" width="320"><br>收件箱</td>
    <td align="center"><img src="screenshots/2.png" alt="域名" width="320"><br>域名</td>
    <td align="center"><img src="screenshots/3.png" alt="邮箱" width="320"><br>邮箱</td>
  </tr>
  <tr>
    <td align="center"><img src="screenshots/4.png" alt="日历" width="320"><br>日历</td>
    <td align="center"><img src="screenshots/5.png" alt="预约" width="320"><br>预约</td>
    <td align="center"><img src="screenshots/6.png" alt="云盘" width="320"><br>云盘</td>
  </tr>
</table>

## 项目功能

| 功能 | 说明 |
| --- | --- |
| 邮件 | 自定义域名邮箱、邮箱别名、共享收件箱、会话标签和 API 发信。每个域名可分别选择 Cloudflare、Resend 或 Amazon SES 收信和发信。 |
| 收件规则 | 按条件存储、转发、拒收或归类来信，可单独整理订阅简报和推广邮件。 |
| 日历和联系人 | 支持重复日程、时区和邮件邀请，可通过 CalDAV 和 CardDAV 同步。 |
| 预约 | 通过公开链接让他人预约你的空闲时段。 |
| 云盘 | 存储和共享文件。 |
| AI 助手 | 搜索邮件、起草回复、管理日程，并通过 MCP 连接其他 AI 工具。 |
| 管理后台 | 管理用户、邮箱权限、API 密钥和 Webhook，查看审计日志，备份和恢复数据。 |
| 数据导入 | 支持 `.eml`、`.mbox` 和 [Google Takeout](docs/import.md)，可迁移邮件、日历、联系人和云盘文件。支持的平台也可从 IMAP 导入邮件。 |

界面支持 34 种语言，可将新访客的默认语言设为简体中文。 [语言设置](docs/localization.md)

## 部署方式

| 平台 | 数据库与文件存储 | 邮件如何进入 Mailflare |
| --- | --- | --- |
| Cloudflare Workers | 默认 D1 和 R2，由 Worker 直接访问 | Email Routing 把邮件交给 Worker。也支持 Resend 或 Amazon SES。 |
| Vercel | 单独配置托管数据库和私有对象存储 | Cloudflare 邮件中继 Worker、Resend 或 Amazon SES 通过 HTTPS 投递。 |

下文用 `mail.example.com` 表示打开网页的域名，用 `hello@example.com` 表示邮箱地址。前者通过 Worker 自定义域名或 Vercel Domains 配置，后者由 `example.com` 的 MX 记录决定。更换已有邮件服务前，先核对现有 MX 记录和迁移安排。 [收发信服务商指南](docs/providers.md#switch-receiving-provider)

## Cloudflare Workers 部署

### 第一步 · 准备账号和运行时令牌

将计划收信的域名加入 Cloudflare，并确认其 DNS 已生效。用目标 Cloudflare 账户部署 Worker。Cloudflare Email Routing 可用于收信。使用 Cloudflare Email Sending 向任意外部地址发信时，需要 Workers 付费套餐。也可以按域名选用 Resend 或 Amazon SES 发信。 [Cloudflare 收信指南](https://developers.cloudflare.com/email-service/get-started/route-emails/) · [Cloudflare Email Service](https://developers.cloudflare.com/email-service/)

在 Cloudflare 的 **Manage Account → Account API Tokens** 创建 Mailflare 运行时令牌。把区域权限限定在准备接入的域名。令牌值保存为 Worker 密钥 `CF_TOKEN`，填入实际令牌值即可。Cloudflare Git 构建或 Wrangler 使用自己的部署身份。 [令牌权限说明](https://developers.cloudflare.com/fundamentals/api/reference/permissions/)

| 作用范围 | 权限 |
| --- | --- |
| 需要接入的区域 | **Zone · Read**、**DNS · Edit**、**Zone Settings · Edit**、**Email Routing Rules · Edit** |
| 使用已验证的转发目标时 | 在目标账户添加 **Email Routing Addresses · Edit** |
| 使用 Cloudflare Email Sending 时 | 在目标账户添加 **Email Sending · Edit**，并在 Email Service 中接入发信域名 |

### 第二步 · 部署 Worker

点击 README 顶部的 **部署到 Cloudflare**。也可以在 **Workers & Pages** 中连接 `zhusun2024/mailflare` 或你从这个 fork 建立的副本。仓库根目录是构建目录，生产分支选 `main`。

1. Worker 名称填写 `mailflare`。仓库中的自引用绑定和默认收信规则都使用这个名称。
2. 如果界面分别要求构建和部署命令，填写 `npm run build` 和 `npm run deploy:worker`。如果只要求一个部署命令，使用 `npm run deploy`，它会先构建再发布。
3. 确认绑定指向目标账户中的 D1 `mailflare`、R2 `mailflare-raw` 和下表的队列。新安装可让部署向导创建资源。已有安装应检查是否选中了原有数据库和存储桶。 [Workers Builds 配置](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [部署按钮的资源配置](https://developers.cloudflare.com/workers/platform/deploy-buttons/)

   | 类型或绑定 | 资源名 | 用途 |
   | --- | --- | --- |
   | `DB` | `mailflare` | 邮箱、账户、日历等记录 |
   | `BUCKET` | `mailflare-raw` | 邮件原文、附件、云盘和备份 |
   | `INBOUND_QUEUE` | `mailflare-inbound` | 收信处理 |
   | `OUTBOUND_QUEUE` | `mailflare-outbound` | 发信任务 |
   | `AGENT_QUEUE` | `mailflare-agent` | 邮件助手任务 |
   | 收信死信队列 | `mailflare-inbound-dlq` | 保存重试仍失败的收信任务 |

4. 在部署向导中填写 `CF_TOKEN`，或到 **Worker → Settings → Variables and Secrets** 添加 Secret。需要固定网站地址时，在 Worker 的 **Domains & Routes** 添加自定义域名，并将 `APP_URL` 设为该 HTTPS 地址。默认语言可选填 `MAILFLARE_DEFAULT_LOCALE=zh-CN`。 [Worker 自定义域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [默认语言](docs/localization.md)

<details>
<summary>使用 Wrangler 手动部署</summary>

使用 Node.js 22，在仓库根目录执行。登录后可用 `npx wrangler whoami` 核对目标账户。

```bash
git clone https://github.com/zhusun2024/mailflare.git
cd mailflare
npm ci
npx wrangler login
```

如果资源尚未创建，按需运行对应命令。已有资源直接复用。

```bash
npx wrangler d1 create mailflare
npx wrangler r2 bucket create mailflare-raw
npx wrangler queues create mailflare-inbound
npx wrangler queues create mailflare-outbound
npx wrangler queues create mailflare-agent
npx wrangler queues create mailflare-inbound-dlq
```

如需绑定指定 D1，在本地 `wrangler.jsonc` 中为 `DB` 填入该数据库的 `database_id`。用部署账户执行发布，再按终端提示录入运行时密钥。数据库 ID 和密钥保留在安装环境。

```bash
npm run deploy
npx wrangler secret put CF_TOKEN
```

</details>

### 第三步 · 初始化和验证收发信

1. 打开部署后的 HTTPS 地址，访问 `/setup`。等待配置检查和数据库初始化完成，创建首个管理员。
2. 添加邮箱域名。按提示选择收信和发信服务。使用 Cloudflare 收信时，确认 Email Routing 已启用，地址规则指向 `mailflare` Worker。如果出现已有 MX 记录的迁移提示，核对后再确认。 [Cloudflare 邮件配置](docs/provider-cloudflare.md)
3. 创建第一个邮箱，例如 `hello@example.com`。从外部邮箱发信测试收件，再从 Mailflare 回复。收不到邮件时先检查域名的 MX 和 Worker 路由。发不出时检查发信服务状态、DNS 验证和套餐权限。 [故障排查](docs/troubleshooting.md)

## Vercel 部署

下面使用 **Turso + 私有 Vercel Blob + Vercel Queues**。托管 PostgreSQL 或 MySQL 也可以作为数据库，AWS S3 或 Backblaze B2 可用作文件存储。需要后两种存储时，按指南给生产域名配置浏览器上传所需的 CORS。 [数据库配置](docs/databases.md) · [其他存储与 CORS](docs/deploy-vercel.md#bucket-cors) · [Vercel Queues](https://vercel.com/docs/queues)

Vercel Hobby 适用于个人非商业用途。选择套餐前，查看函数、Blob 和队列配额。 [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Blob 配额与价格](https://vercel.com/docs/vercel-blob/usage-and-pricing)

### 第一步 · 导入仓库

在 Vercel 选择 **Add New → Project**，导入 `zhusun2024/mailflare` 或你的副本。生产分支选择 `main`，框架选 **Next.js**，Root Directory 使用仓库根目录。可以选择与项目 CI 一致的 Node.js 22。仓库里的 `vercel.json` 已声明安装命令 `npm ci`、构建命令 `npm run build:vercel`、后台队列和每日定时任务。 [Git 部署](https://vercel.com/docs/git) · [Node.js 版本](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

### 第二步 · 连接数据库和私有存储

1. 打开项目的 **Storage** 或 **Marketplace**，创建或选择 Turso 数据库并连接到项目。保留默认环境变量前缀。生产环境关掉 **Create database branch for deployment**，让每次发布继续使用同一个生产数据库。将数据库选在与 Vercel Functions 相近的区域。 [Turso 集成](https://vercel.com/marketplace/tursocloud/database) · [数据库配置](docs/deploy-vercel.md#database)
2. 在 **Storage** 创建 **Private** 类型的 Blob 存储并连接项目。存储里的邮件、附件、云盘文件和备份通过应用访问。连接后检查 `BLOB_STORE_ID` 或 `BLOB_READ_WRITE_TOKEN` 是否出现在生产环境中。 [Vercel 私有 Blob](https://vercel.com/docs/vercel-blob/private-storage)
3. 在项目的 **Settings → Environment Variables** 选择 **Production**，检查下表。预览环境使用独立数据库、存储和 `APP_URL`。 [Vercel 环境变量](https://vercel.com/docs/environment-variables)

   | 变量 | 配置方式 |
   | --- | --- |
   | `CRON_SECRET` | 必填。用密码管理器生成随机长字符串并保存为密钥，供 Vercel 和 Mailflare 验证定时任务。 |
   | `APP_URL` | 生产站点的公开 HTTPS 地址，如 `https://mail.example.com`。未显式设置时，应用会读取 Vercel 提供的生产域名。 |
   | `TURSO_DATABASE_URL`、`TURSO_AUTH_TOKEN` | 使用 Turso 集成时由连接自动配置。若手动配置，改用 `DATABASE_URL` 和 `DATABASE_AUTH_TOKEN`。托管 PostgreSQL 或 MySQL 使用 `DATABASE_URL`。 |
   | `BLOB_STORE_ID` 或 `BLOB_READ_WRITE_TOKEN` | 连接私有 Blob 存储后由集成提供。 |
   | `MAILFLARE_DEFAULT_LOCALE` | 可选。填 `zh-CN`，为没有语言偏好的访客显示简体中文。 |

### 第三步 · 部署、初始化和启动定时任务

1. 使用自定义域名时，在 **Settings → Domains** 添加域名，按提示完成 DNS 验证，并同步更新 `APP_URL`。让生产域名可以直接接收邮件服务商和定时任务的请求。若项目的 **Deployment Protection** 拦截了生产域名，在生产环境解除该限制。 [配置自定义域名](https://vercel.com/docs/domains/working-with-domains/add-a-domain) · [Deployment Protection](https://vercel.com/docs/deployment-protection)
2. 在 **Deployments** 对生产部署执行 **Redeploy**，让服务连接和环境变量生效。部署成功后打开 `/setup`，等待数据库迁移，创建首个管理员。Turso 首次初始化可能需要几分钟。如果检查持续卡住，到函数日志中查看 `/api/setup/prepare`。 [首次安装说明](docs/deploy-vercel.md#first-setup)
3. 使用默认 Vercel Queues 时，准备好本机环境变量 `CRON_SECRET`，把下面的示例域名改为生产站点，然后执行一次。提醒、导入和清理等任务随后由队列每五分钟调度。成功时接口返回 HTTP `200`，响应中的 `failed` 为空数组。使用 QStash 时，按指南建立 QStash 的五分钟计划。 [定时任务说明](docs/deploy-vercel.md#five-minute-schedule) · [Vercel Cron 鉴权](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs#securing-cron-jobs)

   ```bash
   curl --fail-with-body https://mail.example.com/api/internal/cron/frequent \
     -H "Authorization: Bearer $CRON_SECRET"
   ```

   在 PowerShell 中可用同一个环境变量执行。

   ```powershell
   Invoke-RestMethod 'https://mail.example.com/api/internal/cron/frequent' -Headers @{ Authorization = "Bearer $env:CRON_SECRET" }
   ```

### 第四步 · 配置收发信

使用 Cloudflare Email Routing 收信时，由 `mailflare-email-relay` Worker 接收原始邮件，再通过 HTTPS 交给 Vercel 上的 Mailflare。

1. 在 Vercel 生产环境添加随机长密钥 `INBOUND_WEBHOOK_SECRET`。如果由 Mailflare 通过 Cloudflare API 管理域名，再配置 `CF_TOKEN` 和 `CF_EMAIL_WORKER_NAME=mailflare-email-relay`。添加后重新部署 Vercel。
2. 在本仓库根目录进入中继目录，登录同一个拥有收信域名的 Cloudflare 账户，部署中继。按提示把 `MAILFLARE_URL` 设置为 Vercel 生产 HTTPS 地址，并录入与 Vercel 相同的 `INBOUND_WEBHOOK_SECRET`。 [中继部署说明](deploy/cloudflare-email-relay/README.md)

   ```bash
   cd deploy/cloudflare-email-relay
   npm ci
   npx wrangler login
   npm run deploy
   npx wrangler secret put MAILFLARE_URL
   npx wrangler secret put INBOUND_WEBHOOK_SECRET
   ```

3. 在 Mailflare 的 **管理后台 → 域名** 添加邮箱域名，并创建要接收邮件的邮箱。再到 Cloudflare 的 Email Routing，为待接入的地址配置 **Send to a Worker**，选择 `mailflare-email-relay`。需要接管整个域名时，再配置 catch-all。 [Cloudflare 路由规则](https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/)
4. 从外部地址发信，确认邮件进入 Mailflare。发信可在 **管理后台 → 域名** 给该域名配置 Resend 或 Amazon SES。也可配置 `SMTP_URL`，或用 `CF_ACCOUNT_ID` 和具备发信权限的 `CF_TOKEN` 连接 Cloudflare Email Sending。配置后，从 Mailflare 回复刚收到的测试邮件。收信若改用 Resend 或 SES，在域名页选择对应服务并完成 HTTPS 投递配置。 [收发信服务商](docs/providers.md) · [Vercel 收发信](docs/deploy-vercel.md#receiving-mail)

Vercel 的实时更新采用轮询，且不支持 IMAP 导入。API 请求大小和存储配额也取决于所用平台。 [Vercel 部署限制](docs/deploy-vercel.md#limits)

## 更新现有部署

本 fork 的生产分支为 `main`。绑定 Git 自动部署后，推送到生产分支会触发重新构建。升级前在 **管理后台 → 备份** 保留一份数据库备份，部署成功后在管理设置检查待应用迁移，并验证登录、收件、发件和附件。维护本 fork 时，从本地合并上游并复验定制功能，再发布到 fork 的生产分支。 [备份与恢复](docs/usage/admin-backups.md) · [数据库迁移](docs/deployment.md#database-migrations)

## Docker 与本地开发

### Docker 自托管

Docker 可使用单个容器、SQLite 和本地文件。克隆本仓库后，根据 `.env.docker.example` 创建并编辑 `.env.docker`，再从当前源码构建。 [Docker 部署指南](docs/deploy-docker.md)

```bash
cp .env.docker.example .env.docker
docker compose up -d --build
```

### 本地开发

使用 Node.js 22，在仓库根目录运行。

```bash
cp .dev.vars.example .dev.vars
npm ci
npm run db:migrate:local
npm run dev
```

将 Cloudflare 凭据写入 `.dev.vars`，然后打开 `http://localhost:3000`。

| 命令 | 用途 |
| --- | --- |
| `npm run db:seed` | 在应用运行时填充示例数据 |
| `npm run build` | 构建 Worker |
| `npm run deploy` | 构建并部署 Worker |
| `npm run lint` | 运行代码检查 |

修改数据库结构时，每种数据库方言都需要对应的迁移。详见 [数据库迁移指南](docs/databases.md#migrations)。

## 文档

### 使用 Mailflare

- [入门](docs/usage/getting-started.md)
- [撰写与发送邮件](docs/usage/email.md)
- [整理邮件](docs/usage/organize.md)
- [联系人](docs/usage/contacts.md)
- [日历](docs/usage/calendar.md)
- [同步日历与联系人](docs/caldav-carddav.md)
- [预约](docs/usage/booking.md)
- [云盘](docs/usage/drive.md)
- [账户安全](docs/usage/account-security.md)
- [邮件客户端](docs/usage/mail-apps.md)
- [管理人员和邮箱](docs/usage/admin-users.md)
- [备份与恢复](docs/usage/admin-backups.md)

### 部署与参考

- [部署与配置](docs/deployment.md)
- [Cloudflare 部署](docs/deploy-cloudflare.md)
- [Docker 自托管](docs/deploy-docker.md)
- [Vercel 部署](docs/deploy-vercel.md)
- [数据库](docs/databases.md)
- [收发邮件服务商](docs/providers.md)
- [Cloudflare 邮件](docs/provider-cloudflare.md)
- [Resend](docs/provider-resend.md)
- [Amazon SES](docs/provider-ses.md)
- [故障排查](docs/troubleshooting.md)
- [Google Takeout 导入](docs/import.md)
- [邮件助手与 MCP](docs/email-assistant-and-mcp.md)
- [垃圾邮件防护](docs/spam-protection.md)
- [推广邮件和订阅](docs/promotions.md)
- [退信与投诉抑制名单](docs/deliverability.md)
- [DMARC 汇总报告](docs/dmarc-reports.md)
- [MTA-STS 和 TLS 报告](docs/mta-sts.md)
- [安全说明](docs/security.md)
- [API 与集成](docs/api.md)
- [界面语言](docs/localization.md)

## 许可证

请参阅 [LICENSE](LICENSE)。
