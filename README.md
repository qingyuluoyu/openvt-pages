# openvt 工作台演示

[打开演示](https://qingyuluoyu.github.io/openvt-pages/)

公开演示使用内置示例数据，可查看工作台、项目看板和工作项详情，支持按状态与关键词筛选。无需登录。

## 构建

需要 Node.js 20.19+ 或 22.12+。在仓库根目录运行下面的命令。

    npm --prefix web ci
    npm --prefix web run typecheck:pages
    npm --prefix web run build:pages

生成目录为 web/dist-pages。GitHub Pages 从 main 分支的 docs 目录发布。发布前可通过 VITE_PAGES_SOURCE_URL 指定页面页脚的源码链接。

## 许可证

本演示基于 OpenVort 修改。原项目版权归原项目及贡献者所有（© 2025 OpenVort）。本仓库源码按 AGPL-3.0-or-later 发布。完整许可条款见 LICENSE。
