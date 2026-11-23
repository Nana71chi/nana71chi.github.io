# 隐匿于市的小空间

站点由 GitHub Pages 构建。项目正文在 `_projects/`，个人介绍在 `about-me/index.md`。

## 写一篇项目文章

1. 在 GitHub 打开 `_projects`，点击 **Add file → Create new file**。用简短的英文名称保存，例如 `new-project.md`。文件名会成为文章链接的一部分。
2. 复制一篇现有文章的开头与结构，改写标题、项目时间、类别、简介和正文。时间使用 `YYYY.MM` 或 `YYYY.MM–YYYY.MM`。正文使用 Markdown，`##` 表示小节标题。
3. 点击 **Commit changes**，根据仓库设置直接提交到发布分支，或先提交到新分支再合并。文章归档会随 Pages 构建一起更新。要在分类中展示文章，可在对应的分类页加入链接。

摄影、绘图、个人项目和公司项目的页面分别是 `photography/index.md`、`drawing/index.md`、`projects/personal/index.md` 和 `projects/company/index.md`。

摄影和视频的条目分别在 `_data/galleries/photos.json` 和 `_data/galleries/videos.json`。更新素材时，将文件放进 `assets/portfolio/galleries/` 对应子目录，并在清单中填写标题、素材路径、缩略图路径和 `YYYY-MM-DD` 日期。若只知道文件日期，可在 `date_basis` 中注明来源。两页默认按日期从新到旧展示。

首页在 `index.html`。公开页面使用昵称「七一」，添加文章时只填写愿意公开的项目内容。旧文章、旧关于页和按年、月的归档仍在原路径下。
