# MBTI 人格测试

一个手机和平板优先的 20 题 MBTI 动物人格测试，使用 React 18 + Vite 构建，无 UI 框架。

线上地址：**https://mbti.hcrx.ltd**

## 功能

- 20 道题，题目顺序和选项顺序每次开始都会重新打乱
- 选项 A / B / C / D 分别对应 4 / 3 / 2 / 1 分，映射到 16 种动物人格
- 必须答完 20 题才能查看结果，未答完时按钮显示剩余题数并禁用
- 手机、iPad、Android 平板单屏答题；电脑访问时提示使用手机或平板
- 结果缓存在浏览器 `localStorage`，再次打开直接展示上次结果
- “再测一次”会清除缓存并重新开始
- 结果页按文档显示“主副人格组合 / 多元混合人格”标签
- 一键生成 1080×1440 分享海报，包含 MBTI 类型、动物人格、得分和二维码

## 开发

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

本地桌面预览可通过 `http://localhost:5173/?preview=1` 临时绕过设备限制。

## 目录

- `src/main.jsx`：题目、计分、页面与分享海报
- `src/styles.css`：移动端 / 平板响应式样式
- `public/qr/`：测试链接二维码（SVG、PNG）
- `tools/generate_qr.py`：二维码生成脚本（需要 `segno`）

## 数据与缓存

- 结果缓存键：`mbti.result.v2`
- 缓存包含版本号和 16 种动物得分，损坏数据会自动清除
- 答题过程不保存，刷新答题页会重新开始
- 二维码指向：`https://mbti.hcrx.ltd`

## 说明

- 结果中的 MBTI 类型来自文档的动物人格映射，不是四维独立计分
- 部署与服务器配置不包含在公开仓库中

## License

MIT
