# 在场证明 · 第二版视频

[互动预览](../../README.md)　·　[留住这一笔](../../delivery/在场证明（第二版）%20-%20C97FA256.svg)　·　[准备本地录音](../../inputs/README.md)

![视频第 128 帧，红心收笔](qa/开场.jpg)

本页记录第二版成片及其重建步骤。仓库不含录音和 MP4。导出后双击任一 MP4 即可离线观看。两版画面内容相同，均为 60 帧每秒，时长 3 分 34.65 秒。4K 保留了纸纹、细线和文字的细节，播放卡顿时可直接换到 1080p。片中有快切和短暂闪光。

## 留下的是哪一笔

我让 `world.` 的句点动起来，手写一颗略微不对称的心。第一声响起时，它成了开关。到「若我是唯一的神」那句，原本高高在上的她需要把你的心接住，才能继续唱到「你就是我存在的证明」。最后，你的笔迹落在她生成的花里。

| 片内时间 | 这一笔在哪里 |
| --- | --- |
| 00:00.47 – 00:01.98 | 笔尖沿着封面的句点展开，转弯、减速再抬笔 |
| 00:02.30 | 音乐接入，手写的红心滑入开关 |
| 01:11 前后 | 一笔红心与一个结组成笑脸 |
| 01:28.93 | 她双手捧着这颗心 |
| 01:45.08 | 黑裙镜头，颈后的宝石应着两次重音发光 |
| 03:34 | 红心落在七瓣花的花心，留下编号 C97FA256 |

这次使用的是模拟笔输入。视频保留了这一次放映的结果，想亲手画另一笔请打开同名 HTML。SVG 保存了原播放器生成的印样，可以放大查看。歌曲为 Mili《world.execute(me);》。须自行提供与工程匹配的原曲录音。

## 这次的成片

| 版本 | 画面 | 大小 | 逐帧核对 |
| --- | --- | --- | --- |
| 4K | 3840 × 2160 | 2.97 GB | [12,879 帧](qa/master-uhd-check.json) |
| 1080p | 1920 × 1080 | 455 MB | [12,879 帧](qa/master-hd-check.json) |

成片采用 H.264 High、BT.709 和 44.1 kHz 立体声 AAC。每帧显示时间准确落在 1/60 秒的间隔上。两版的音画结束时间相同，每版从原曲中抽检 33 处，左右声道的最大相对延迟都为零个样本。画面在压缩后与 89 个独立重绘的画面作比对，覆盖全部 13 个接缝、6 处重试、开场、主要人物镜头和片尾。1080p 报告中第 1366 至 1370 帧的低明暗差来自蝴蝶转场时铺满画面的红色圆形。

本机 Chrome 连续播放完整 4K 成片，浏览器报告丢帧数为零。Chrome 和 Edge 分别在两个版本上测试了 14 处跳转、暂停、继续和自然播放结束。两版 MP4 内的 AAC 数据逐包一致。

[渲染记录](qa/manifest.json)　·　[Chrome 与 Edge 跳转测试](qa/master-play-seek.json)　·　[4K 连续播放记录](qa/master-play-continuous.json)

## 制作文件

- [gesture.mjs](gesture.mjs) 定义手绘轨迹、速度和压感。按每秒 180 个采样点送入播放器，原播放器筛选后保留了 [266 个点](qa/trajectory.json)。各点依次记录画布横纵坐标、毫秒和压力。
- [stage.mjs](stage.mjs) 对照 [第二版源码](../../bloom2/README.md) 和交付版 HTML 的哈希，临时生成独立的放映页面。[clock.js](clock.js) 通过原播放器的按下、移动、松开事件产生标记和花形。[prelude.js](prelude.js) 在封面绘出同一笔。仅在视频里略去可点击的提示和按钮。
- [render.mjs](render.mjs) 逐帧读取 3840 × 2160 的 WebGL 画布。每个画面分别送到两路 H.264 编码器，1080p 直接从原始画面缩小。每 960 帧记录一次校验值，遇到浏览器超时会在续画前重新核对笔迹和印花。合并时直接复制视频流。原曲只编码一次为立体声 AAC，开头留出 101430 个静音样本，精确对应 138 帧。
- [reference.mjs](reference.mjs) 在另一次独立放映中绘制对照帧。[verify.py](verify.py) 解码检查每帧时间、画面和声道同步。[publish.py](publish.py) 核对指纹后复制到本地交付目录，发现同名异版时停止。[play.mjs](play.mjs) 在独立的静音浏览器中直接试播交付的文件。

## 在本机复现

在 Windows 项目根目录打开 PowerShell。准备 Node.js 24、Chrome、Edge 和 Python 3.12。先按[音轨说明](../../inputs/README.md)放入匹配的录音，安装可选的视频工具。编码程序来自 `imageio_ffmpeg`，也可在启动 Node 前给当前进程设置 `FFMPEG` 指向包含 libx264 的 FFmpeg。验证环境使用 Python 3.12、PyAV、NumPy、SciPy、OpenCV。请保留 `work/browser.mjs` 和 `html-src/qa/local-pipe.mjs`。画面传输只经过本机回环接口，观看成片不需要服务器。

安装和导出可使用下列命令。所有依赖都放在本项目的虚拟环境里。中间文件放在项目内的 `_temp`，建议留出 15 GB。

```powershell
[void][IO.Directory]::CreateDirectory((Join-Path $PWD '_temp'))
$env:TEMP = Join-Path $PWD '_temp'
$env:TMP = $env:TEMP
$env:PYTHONDONTWRITEBYTECODE = '1'
$env:PIP_CACHE_DIR = Join-Path $env:TEMP 'pip-cache'
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
node bloom2/build.mjs
node bloom2/qa/integrity.mjs
node work/bloom2-film/render.mjs sample
node work/bloom2-film/reference.mjs sample
.\.venv\Scripts\python.exe -B -X utf8 work/bloom2-film/verify.py --sample
```

试片为开头 4 秒。正式重建使用下面三条命令，产物和报告位于 `_temp/bloom2-film`。其中 `master/master-uhd.mp4` 与 `master/master-hd.mp4` 是两档成片。已有正式交付文件时，重建可到此为止。重新编码时显卡、浏览器和编码器版本都可能影响成片字节。

```powershell
node work/bloom2-film/render.mjs master
node work/bloom2-film/reference.mjs
.\.venv\Scripts\python.exe -B -X utf8 work/bloom2-film/verify.py
```

验证通过后，执行下列命令复制成片到 `delivery` 并试播。新生成的检查记录位于 `work/bloom2-film/qa-local`。存档的原始记录在 `qa`，两者互相独立。完整播放测试约需四分钟。

```powershell
.\.venv\Scripts\python.exe -B -X utf8 work/bloom2-film/publish.py
node work/bloom2-film/play.mjs
node work/bloom2-film/play.mjs --continuous --chrome --uhd
```

脚本固定核对原片哈希、笔迹编号、点数与花瓣数，以防替换素材后混用旧画面。若要创作另一版，请复制工程，为新笔迹更新对应的校验值和片名。原 HTML 里可以随时重新落笔，无需运行这些脚本。
