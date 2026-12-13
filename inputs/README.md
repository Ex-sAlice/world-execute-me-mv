# 本地音轨

仓库不包含录音。运行 `node bloom2/build.mjs --preview` 即可生成 `delivery/preview.html`。打开文件，在封面上选择自己的录音或直接静音放映。所选文件只在浏览器里使用，刷新即可清除。

如果要精确重建当时的含音轨 HTML 和固定帧率视频，请将你有权使用的 Mili《world.execute(me);》相同版本录音放到这个目录，文件名为 `song.mp3`。原始录音为 44.1 kHz 双声道，解码后 9,364,655 个样本，约 212.35 秒。构建程序会比对文件的 SHA-256。

```text
028ea8b1cf10c5faeca6ff4b2f6acbe3bd0926a5c2c045e7893857d505dbad61
```

从工程根目录运行 `node bloom2/build.mjs`。若文件是另一版编码，请先使用预览内的音轨选择器。即使总时长接近，不同录音的起音也可能有差异。这个目录中的其他文件默认由 Git 忽略。
