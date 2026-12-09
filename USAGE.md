# GitHub 图片批量上传助手

在 Settings → Pages 选择 Deploy from a branch，main / (root)，Save。

创建 Fine-grained personal access token，仅选择目标图片仓库，Contents: Read and write。不要将 Token 提交到仓库。使用页面输入 Token，连接后选择已有非空分支及目录，选择图片或 ZIP，预览后上传。每批创建一个 commit。公开仓库可直接访问 Raw 链接；私有仓库需要授权。

当前限制：RAR/7z 尚未实现；ZIP 仅支持 UTF-8 文件名、stored/deflate、非加密、非 ZIP64；不递归解压嵌套压缩包。每张 50 MiB，每批 512 MiB、5000 张。失败重试整批，分支冲突不会强制覆盖。浏览器兼容性及真实上传尚未验证。请先使用测试仓库。不要使用上传工具自身仓库作为图片目标，以免覆盖网站文件。
