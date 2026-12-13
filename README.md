# 在场证明 · world.execute(me);

一支可以亲手写进去的交互式 MV，配合 Mili 的《world.execute(me);》创作。这里是第二版的可编辑工程。

![在 world 与 execute 之间，手写红心刚刚收笔](work/bloom2-film/qa/开场.jpg)

我把 `world.` 的句点留给了画面前的人。你在封面画下的一笔，会接通电源，穿过一段段歌词，落进她的掌心，最后开成一朵可以带走的花。

她可以重放这一笔无数次。下一笔，只能等你。

## 从这里开始

下载工程并解压，在根目录用 Node.js 运行下面一条命令。使用 Node.js 24 验证过，无需安装 npm 包。

```sh
node bloom2/build.mjs --preview
```

用 Chrome 或 Edge 打开生成的 `delivery/preview.html`。在封面画一笔，松手就能静音观看全片。也可以先点右下角的「选择配乐」，载入自己有权使用的约 3 分 32 秒的原曲录音。页面离线工作，音频和手写轨迹都留在本机。

| 操作 | 效果 |
| --- | --- |
| 画一笔、轻点或按空格 | 从封面开始放映 |
| 空格或单击画面 | 暂停或继续 |
| ← / → | 快退或快进 5 秒。按住 Shift 时为 1 秒 |
| F / R | 全屏 / 回封面重新落笔 |
| 片尾按 S | 将这一笔生成的印花保存为 SVG |

放映包含快切、旋转和短暂闪光。手机建议横屏。没有 WebGL 2 时会回退到 Canvas 2D，部分立体和光影效果会简化。

## 打开工程

![九个分镜里同一笔红心的变化](bloom2/分镜.jpg)

| 想看什么 | 从哪里改 |
| --- | --- |
| 完整分镜与设计笔记 | [互动版说明](bloom2/README.md) · [镜头时间线](bloom2/lib/99-score.js) |
| 十三幅人物原画 | [插图与生成提示词](bloom2/plates/README.md) · [原画册](bloom2/原画册.html)，下载后打开 |
| 画面、纸纹和曲面 | [光影](bloom2/lib/04-light.js) · [曲面着色](bloom2/lib/07-loom.js) |
| 输入和开花 | [播放器](bloom2/control.js) · [笔迹](bloom2/lib/03-breath.js) · [印花](bloom2/lib/38-edition.js) |
| 固定帧率视频 | [制作与重建](work/bloom2-film/README.md) · [手写心形](work/bloom2-film/gesture.mjs) · [这一笔的印样](delivery/在场证明（第二版）%20-%20C97FA256.svg) |
| 检查过程 | [放映实测](bloom2/qa/实测.md) · [预览测试](tools/test-preview.mjs) |

浏览器用代码实时绘制文字、笔迹、几何、粒子和转场，人物使用独立的静态画稿。画面时间由音轨驱动。字形和分析好的音乐包络已包含在源码中。

## 重建视频

成片开头增加了 2.3 秒模拟手写。原播放器接收了 266 个采样点，生成编号 `C97FA256` 的七瓣花。4K 和 1080p 两版均为 60 fps，共 12,879 帧。

要重建含音轨的原版单文件或导出视频，请先阅读[音轨说明](inputs/README.md)。备妥匹配的本地录音后运行 `node bloom2/build.mjs`，再按[视频导出步骤](work/bloom2-film/README.md)操作。无需录音也可运行 `node tools/test-preview.mjs` 测试预览。浏览器测试脚本默认使用 Windows 下的 Chrome，可用 `MV_BROWSER` 指定浏览器程序。

## 署名与范围

音乐与歌词归 Mili 及相应权利人。中文为配合画面创作的意译。十三幅人物画稿使用图像生成工具制作。字形来自 Anton、Bodoni Moda、Space Grotesk、Noto Serif SC，相关授权随[字体工具](bloom2/type/)保留。

本仓库公开第二版工程，未附歌曲录音、含原曲的 HTML 或 MP4、人物参考原件和其他版本。公开可见性不改变各素材原有的权利归属。
