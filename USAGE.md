# GitHub 图片批量上传助手

访问 GitHub Pages 页面。创建 Fine-grained personal access token，仅选择目标图片仓库并授予 Contents: Read and write。Token 只放在页面输入框，刷新后消失，不要写入仓库。连接后选择仓库、分支和目录（可输入新目录），添加多张图片或 ZIP、RAR、7z，检查预览和文件名，点击上传；每批图片写入一个 Git commit。可复制或导出链接。公开仓库的 Raw 链接可直接查看，私有仓库链接需要授权。请使用独立图片仓库，不要选择本工具仓库。

ZIP 支持 UTF-8 文件名、stored/deflate、非加密、非 ZIP64；RAR/7z 使用仓库自带的 libarchive WebAssembly 本地解压。每张最多 50 MiB，每批最多 512 MiB、5000 张。失败后重试整批；分支发生冲突时不会强制覆盖。压缩包不会递归解压。

网页没有服务端，也不调用 AI API；文件在浏览器本地处理后直接通过 GitHub API 上传。GitHub API 的请求能在浏览器开发者工具中看到授权头，避免在不可信浏览器环境使用 Token。
