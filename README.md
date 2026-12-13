<img src="public/icon-192.png" alt="Mailflare" width="96" />

# Mailflare

Mailflare 是可自行托管的 Google Workspace 替代方案，提供**自定义域名邮箱**、**日历、云盘和预约**，并内置 **AI 助手**。可部署到 Cloudflare、Docker 或 Vercel。

如果希望使用托管服务，可以试用注重邮件送达率的 [Mailflare Cloud](https://mailflare.co?ref=github)。

[![部署到 Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/hieunc229/mailflare)
<a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare&amp;env=CRON_SECRET&amp;envDescription=See%20docs%2Fdeploy-vercel.md&amp;envLink=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare%2Fblob%2Fmain%2Fdocs%2Fdeploy-vercel.md" rel="nofollow"><img src="https://camo.githubusercontent.com/ff0e5692ba93a62d065d9523e5a7e15ed5e2e15a2866758b3276a4f7b77eaac6/68747470733a2f2f76657263656c2e636f6d2f627574746f6e" alt="部署到 Vercel" data-canonical-src="https://vercel.com/button" style="max-width: 100%;height: 39px;"></a>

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

## 功能

| 功能 | 说明 |
| --- | --- |
| 邮件 | 自定义域名的个人或共享邮箱，支持访问权限管理。通过 Cloudflare Email、Resend 或 Amazon SES 收发邮件。 |
| 路由规则 | 存储、转发、拒收或分类收到的邮件，可以用一条规则整理简报和推广邮件。 |
| 日历 | 支持重复日程、时区、邮件邀请，以及 CalDAV 同步。 |
| 预约 | 通过公开链接让他人预约你的空闲时段。 |
| 云盘 | 存储和共享文件。 |
| AI 助手 | 搜索邮件、起草回复、管理日程，并通过 MCP 连接其他 AI 工具。 |
| 管理后台 | 管理用户、API 密钥、Webhook、审计日志和备份。此自托管版本默认启用 Team 功能。 |
| 导入 | 支持 IMAP、Gmail Takeout、`.eml` 和 `.mbox`，还可从 [Google Takeout](docs/import.md) 导入日历、联系人和云盘文件。 |
| 数据库 | 默认 Cloudflare D1，也支持 PostgreSQL、MySQL、Turso / libSQL 和 SQLite 文件。可通过 `DATABASE_URL` 切换。详见 [数据库文档](docs/databases.md)。 |
| 文件存储 | Cloudflare R2、Backblaze B2 或 AWS S3。 |
| 部署 | Cloudflare Workers、单个 Docker 容器或 Vercel。 |

Mailflare 支持 34 种界面语言，包括简体中文，以及从右向左书写的阿拉伯语、乌尔都语和波斯语。完整清单和默认语言设置见 [界面语言](docs/localization.md)。

## 费用

| 用途 | 服务 | 费用 |
| --- | --- | --- |
| 收信 | Cloudflare Email Routing | 免费 |
| 发信 | Resend | 免费额度为每月 3,000 封 |
| 发信 | Amazon SES | 提供免费额度 |
| 发信 | Cloudflare Email Sending | 需要每月 5 美元的 Workers 付费套餐 |

新建 Amazon SES 账户默认处于沙盒环境，可申请生产访问权限。最新费用见各服务商页面。 [Resend 定价](https://resend.com/pricing) · [Amazon SES 定价](https://aws.amazon.com/ses/pricing/) · [Cloudflare 定价](https://developers.cloudflare.com/workers/platform/pricing/)

## 部署到 Cloudflare

你需要一个已添加域名的 Cloudflare 账户，以及一枚用于 `CF_TOKEN` 的 API 令牌。 [令牌配置说明](https://github.com/hieunc229/mailflare/issues/24#issuecomment-5523686105)

| 范围 | 权限 |
| --- | --- |
| 所有账户 | Email Sending:Edit、DNS Settings:Edit、Email Routing Addresses:Edit |
| 所有区域 | DNS Settings:Edit、Email Routing Rules:Edit、Zone Settings:Edit、DNS:Edit |

1. 点击上方 **部署到 Cloudflare**。将应用名称保留为 `mailflare`。
2. 按提示添加 `CF_TOKEN`。
3. 打开 `/setup` 创建管理员账户。
4. 添加同一 Cloudflare 账户中的域名。
5. 创建第一个邮箱并发送一封测试邮件。

详见 [Cloudflare 部署指南](docs/deploy-cloudflare.md) 和 [故障排查](docs/troubleshooting.md)。

## 使用 Docker 自托管

Mailflare 可以在单个容器中运行，使用 SQLite 和本地文件。克隆本仓库后，先复制并编辑 `.env.docker` 配置收发邮件，再构建并启动容器。

```bash
cp .env.docker.example .env.docker
docker compose up -d --build
```

也可以用 `docker compose -f docker-compose.image.yml up -d` 启动预构建镜像。详见 [Docker 部署指南](docs/deploy-docker.md)。

## 部署到 Vercel

[![部署到 Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare&env=CRON_SECRET&envDescription=See%20docs%2Fdeploy-vercel.md&envLink=https%3A%2F%2Fgithub.com%2Fhieunc229%2Fmailflare%2Fblob%2Fmain%2Fdocs%2Fdeploy-vercel.md)

| 用途 | 可选服务 |
| --- | --- |
| 数据库 | 托管数据库，例如 Vercel Marketplace 的 Turso |
| 存储 | 私有 Vercel Blob、AWS S3 或 Backblaze B2 |
| 后台队列 | Vercel Queues（测试版） |
| 收信 | [邮件中继 Worker](deploy/cloudflare-email-relay/README.md)、Resend 或 Amazon SES |

Hobby 套餐适用于非商业用途。部署后配置数据库和存储，再启动 [五分钟定时任务](docs/deploy-vercel.md#five-minute-schedule)。建议将数据库与 Vercel Functions 放在同一区域，缩短 [首次安装](docs/deploy-vercel.md#first-setup) 的等待时间。

本 fork 的 `main` 为 Vercel 生产分支。推送或合并到该分支后，Vercel 会按 `vercel.json` 运行 `npm ci` 和 `npm run build:vercel`，构建成功后发布到生产域名。详见 [Vercel 部署指南](docs/deploy-vercel.md)。

## 使用 AI 助手部署

把 [Cloudflare 指南中的部署步骤](docs/deploy-cloudflare.md#deploy-with-an-ai-coding-agent) 交给具备终端访问权限的 AI 助手，指定要安装的仓库。部署需要通过安全输入提供 Cloudflare 账户 ID、Wrangler 部署令牌和 Worker 运行时令牌 `CF_TOKEN`。完成部署后，打开 `/setup` 创建管理员账户、初始化数据库并绑定域名。

## 本地开发

```bash
cp .dev.vars.example .dev.vars
npm install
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
