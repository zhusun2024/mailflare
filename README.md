<img src="public/icon-192.png" alt="Mailflare" width="96" />

# Mailflare

Mailflare 是可自行托管的 Google Workspace 替代方案，支持**自定义域名邮箱**、**日历、云盘和预约**，并内置 **AI 助手**。可部署到 Cloudflare、Docker 或 Vercel。

**试用 [Mailflare Cloud](https://mailflare.co?ref=github)**，无需自行维护部署，即可使用注重送达率的邮件服务。

[![部署到 Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/hieunc229/mailflare)
<a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare&amp;env=CRON_SECRET&amp;envDescription=See%20docs%2Fvercel.md&amp;envLink=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare%2Fblob%2Fmain%2Fdocs%2Fvercel.md" rel="nofollow"><img src="https://camo.githubusercontent.com/ff0e5692ba93a62d065d9523e5a7e15ed5e2e15a2866758b3276a4f7b77eaac6/68747470733a2f2f76657263656c2e636f6d2f627574746f6e" alt="部署到 Vercel" data-canonical-src="https://vercel.com/button" style="max-width: 100%;height: 39px;"></a>

## 界面截图

<table>
  <tr>
    <td align="center"><img src="screenshots/1.png" alt="收件箱" width="320"><br>收件箱</td>
    <td align="center"><img src="screenshots/2.png" alt="管理域名" width="320"><br>域名</td>
    <td align="center"><img src="screenshots/3.png" alt="管理邮箱" width="320"><br>邮箱</td>
  </tr>
  <tr>
    <td align="center"><img src="screenshots/4.png" alt="日历" width="320"><br>日历</td>
    <td align="center"><img src="screenshots/5.png" alt="预约" width="320"><br>预约</td>
    <td align="center"><img src="screenshots/6.png" alt="云盘" width="320"><br>云盘</td>
  </tr>
</table>

## 功能

### 应用

- **邮件**支持自定义域名的个人邮箱和共享邮箱，并可控制访问权限。可通过 Cloudflare Email、Resend 或 Amazon SES 收发邮件。
- **路由规则**可存储、转发、拒收或归类收到的邮件，也可用一条规则筛选订阅简报和推广邮件。
- **日历**支持重复日程和时区，可通过邮件邀请参与者。
- **预约**可生成公开链接，让他人预约你日历中的空闲时段。
- **云盘**用于存储和共享文件。
- **AI 助手**可搜索邮件、起草回复和管理日程，并支持通过 MCP 连接其他 AI 工具。

### 技术特性

- **数据库**默认使用 Cloudflare D1，也支持 PostgreSQL、MySQL、Turso / libSQL 和本地 SQLite 文件。可通过 `DATABASE_URL` 切换数据库，兼容 Supabase、Neon、PlanetScale、TiDB 等服务。 [数据库文档](docs/databases.md)
- **文件存储**支持 Cloudflare R2、Backblaze B2 和 AWS S3。
- **部署方式**包括 Cloudflare Workers、单个 Docker 容器和 Vercel。
- **管理后台**提供账户管理、API 密钥、Webhook、审计日志和备份。
- **导入**支持从 IMAP、Gmail Takeout、`.eml` 和 `.mbox` 导入邮件，也支持从 Google Takeout 导入日历日程、联系人和云盘文件。 [Google Takeout 导入指南](docs/import.md)

Mailflare 目前支持 34 种语言，包括英语、巴西葡萄牙语、欧洲葡萄牙语、西班牙语、法语、德语、意大利语、荷兰语、波兰语、乌克兰语、俄语、土耳其语、印地语、孟加拉语、马拉地语、泰卢固语、泰米尔语、古吉拉特语、卡纳达语、马拉雅拉姆语、旁遮普语、僧伽罗语、简体中文、日语、韩语、印度尼西亚语、马来语、越南语、泰语、斯瓦希里语、豪萨语，以及从右向左书写的阿拉伯语、乌尔都语和波斯语。

## 费用

收发邮件可以使用服务商的免费额度。

- **收信**可使用免费的 Cloudflare Email Routing。
- **发信**可使用 Resend 的免费套餐（每月 3,000 封邮件）或 Amazon SES。使用 Cloudflare 自有的发信服务需要每月 5 美元的 Workers 付费套餐。

新的 Amazon SES 账户默认处于沙盒环境。可向 AWS 申请生产访问权限解除限制。套餐和报价以服务商公布的信息为准。 [Resend 定价](https://resend.com/pricing) · [Amazon SES 定价](https://aws.amazon.com/ses/pricing/) · [Cloudflare Workers 定价](https://developers.cloudflare.com/workers/platform/pricing/)

## 部署

1. 点击 **部署到 Cloudflare**。将应用名称保留为 `mailflare`，以保证应用正常运行。
2. 打开应用的 `/setup` 页面，创建管理员账户。
3. 添加同一 Cloudflare 账户中的域名，然后创建第一个邮箱。

> Cloudflare 部署需要 `CF_TOKEN`。创建一枚权限范围受限的 API 令牌，并按下表授予权限。 [Cloudflare API 令牌配置说明](https://github.com/hieunc229/mailflare/issues/24#issuecomment-5523686105)
>
> | 范围 | 权限 |
> | --- | --- |
> | 所有账户 | Email Sending:Edit、DNS Settings:Edit、Email Routing Addresses:Edit |
> | 所有区域 | DNS Settings:Edit、Email Routing Rules:Edit、Zone Settings:Edit、DNS:Edit |

其他配置见 [部署指南](docs/deployment.md)。

### 使用 AI 助手部署

可以将以下示例提示词交给具备终端访问权限的 AI 助手，例如 Claude Code 或 Codex。

```text
请从 https://github.com/hieunc229/mailflare 将 Mailflare 安装到我的 Cloudflare 账户。

1. 先阅读 README.md、docs/deployment.md 和 wrangler.jsonc。
2. 请我提供 Cloudflare 账户 ID，并通过安全输入提交两枚 API 令牌。
   一枚供 Wrangler 部署使用，另一枚作为 Worker 的运行时密钥 CF_TOKEN。
   请勿输出令牌、将其提交到 Git 或作为命令行参数传递。
3. 将 Worker 名称保留为 mailflare。创建或复用 D1 数据库 mailflare、
   R2 存储桶 mailflare-raw，以及 mailflare-inbound、mailflare-outbound
   和 mailflare-agent 队列。
4. 安装依赖，执行 npm run deploy，并将 CF_TOKEN 设置为 Worker 密钥。
   远程数据库迁移由 /setup 页面执行。
5. 告知我应用地址及需要我完成的步骤。我会访问 /setup，创建管理员账户并绑定域名。
```

有关令牌权限和其他配置，请参阅 [AI 助手部署指南](docs/deployment.md#deploy-with-an-ai-coding-agent)。

### 使用 Docker 自托管

Mailflare 可作为单个容器运行于任意服务器，并使用本地 SQLite 数据库和文件存储。

```bash
cp .env.docker.example .env.docker
docker compose up -d --build
```

也可以使用预构建镜像直接启动 `docker compose -f docker-compose.image.yml up -d`。 [自托管指南](docs/self-hosting.md)

### 部署到 Vercel

[![部署到 Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare&env=CRON_SECRET&envDescription=See%20docs%2Fvercel.md&envLink=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare%2Fblob%2Fmain%2Fdocs%2Fvercel.md)

Vercel 部署需要托管数据库，例如通过 Vercel Marketplace 连接的 Turso，以及私有 Vercel Blob、AWS S3 或 Backblaze B2 存储。后台任务使用 Vercel Queues（测试版）。收信可以使用邮件中继 Worker、Resend 或 Amazon SES。Hobby 套餐适用于非商业用途。 [Vercel Blob 免费套餐限制](https://vercel.com/docs/vercel-blob/usage-and-pricing) · [邮件中继 Worker](deploy/cloudflare-email-relay/README.md)

部署后，连接数据库和存储，并启动五分钟定时任务。建议让数据库与 Vercel Functions 位于同一区域，便于缩短首次安装时间。 [Vercel 部署指南](docs/vercel.md) · [五分钟定时任务](docs/vercel.md#five-minute-schedule) · [首次安装](docs/vercel.md#first-setup)

#### GitHub 自动部署

本仓库的 `main` 是 Vercel 的生产分支。推送提交或合并 PR 到 `main` 后，Vercel 会按 `vercel.json` 运行 `npm ci` 和 `npm run build:vercel`。构建成功后会发布到生产域名。 [Vercel Git 部署文档](https://vercel.com/docs/git)

## 本地开发

```bash
cp .dev.vars.example .dev.vars
npm install
npm run db:migrate:local
npm run dev
```

将 Cloudflare 凭据写入 `.dev.vars` 后，打开 [localhost:3000](http://localhost:3000)。如需填充示例数据，运行 `npm run db:seed`。

- `npm run build` 构建 Worker。
- `npm run deploy` 构建并部署 Worker。
- `npm run lint` 运行代码检查和类型检查。

修改数据库结构时，需要为每种受支持的数据库生成迁移。 [数据库迁移指南](docs/databases.md#migrations)

## 文档

- [部署与配置](docs/deployment.md)
- [部署到 Vercel](docs/vercel.md)
- [数据库](docs/databases.md)
- [收发邮件服务商](docs/providers.md)
- [API 与集成](docs/api.md)
- [邮件助手与 MCP](docs/email-assistant-and-mcp.md)
- [从 Google Takeout 导入](docs/import.md)
- [添加界面语言](docs/localization.md)
- [故障排查](docs/troubleshooting.md)

## 许可证

请参阅 [LICENSE](LICENSE)。
