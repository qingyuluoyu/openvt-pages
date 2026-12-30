# openvt 公开演示

[打开 openvt](https://qingyuluoyu.github.io/openvt-pages/)

公开演示复用原版导航与页面。工作台、项目管理、知识库、原型、代码仓库、团队协作和管理界面都可浏览。页面使用前端示例数据，支持的增删改查保存在当前浏览器。聊天返回预设示例文本。外部服务、服务器终端、真实账号与密码管理需要完整部署。

## 构建

需要 Node.js 20.19+ 或 22.12+。在仓库根目录运行：

    npm --prefix web ci
    npm --prefix web run typecheck:pages
    npm --prefix web run build:pages

静态产物在 web/dist-pages。GitHub Pages 读取 main 分支的 docs 目录。更新时将构建产物发布到 docs，并保留 .nojekyll。

## 许可证

本演示基于 OpenVort 修改。原项目版权归原项目及贡献者所有（© 2025 OpenVort）。本仓库源码按 AGPL-3.0-or-later 发布。完整许可条款见 LICENSE。
