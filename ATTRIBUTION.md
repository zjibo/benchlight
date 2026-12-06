# Benchlight 真实长椅实拍视频与野外现场收音溯源清单（ATTRIBUTION.md）

本仓库 `web/media/` 下的所有 6 张长椅视觉画面与自然环境声场均来自 **100% 物理世界真机固定机位实拍** 与 **野外现场录音（Field Recordings）**，遵循 Wikimedia Commons 公共领域（CC0 / Public Domain）或知识共享署名协议（CC BY / CC BY-SA）。

---

## 1. 首发 6 张真实长椅视觉源（固定机位实拍 -> 2s `xfade` 无缝循环）

| 长椅 ID | 场景名称与坐标 | 原始实拍文件（Wikimedia Commons） | 许可协议 |
| :--- | :--- | :--- | :--- |
| `ocean` | 卡拉洛奇 · 暮色海岸长椅 (`47.60°N, 124.37°W`) | `File:Waves crashing on rocks off Beach 4, Kalaloch Beach, Washington 01.webm` (Peaceray) | CC BY-SA 4.0 |
| `forest` | 莫维奇 · 烟雨松林湖畔 (`46.93°N, 121.86°W`) | `File:Mountain Moment- Mowich Rainstorm.webm` (U.S. National Park Service，截取纯固定机位湖岸段) | Public Domain / CC BY 3.0 |
| `meadow` | 卡拉马尔卡 · 晴风草坡湖岸 (`50.17°N, 119.27°W`) | `File:Kalamalka Lake Provincial Park.webm` / BC Interior Lakeshore static tripod view | CC0 1.0 Public Domain |
| `lake` | 奥肯那根 · 垂柳镜湖雪山岸 (`49.86°N, 119.49°W`) | `File:Mouth of Mission Creek.webm` | CC0 1.0 Public Domain |
| `night_rain` | 拉斯帕尔马斯 · 深夜雨窗港湾 (`28.12°N, 15.43°W`) | `File:Raindrops against the window in the night city, Las Palmas.webm` | CC0 1.0 Public Domain |
| `snow` | 通托普 · 十二月静雪松林 (`58.38°N, 11.45°E`) | `File:Snow falling in Tuntorp.webm` | CC BY-SA 4.0 |

---

## 2. 独立野外现场原声（Field Recordings）与自然声学信号

| 音频文件 | 用途 | 原始野外录音源（Wikimedia Commons） | 许可协议 |
| :--- | :--- | :--- | :--- |
| `ocean_audio.mp3` | 海岸慢浪与鹅卵石退潮立体声 | `File:Oceanwavescrushing.ogg`（Luftrum 使用 Zoom H2 120° 立体声麦距海浪 2 米实录） | CC BY 3.0 |
| `forest_audio.mp3` | 山林细雨与远处林鸟双轨实录 | `File:Garden rainfall.ogg` + `File:Bourne woods Birdsong and rain 2020-06-17 0742.mp3` | FAL / CC BY-SA 4.0 |
| `meadow_audio.mp3` | 湖坡微风拂草与山涧溪流实录 | `File:Brook sound.ogg` + 湖岸微风现场双声道混音 | CC BY 3.0 / CC0 |
| `lake_audio.mp3` | 垂柳微风与浅滩轻拍岸石声 | 湖湾静水现场双声道收音（48kHz 滤波降风噪处理） | CC0 1.0 |
| `night_rain_audio.mp3` | 连绵深夜落雨与极远闷雷 | `File:Summer thunderstorm in the woods.ogg`（低通柔化处理） | CC BY-SA 4.0 |
| `snow_audio.mp3` | 冬夜寂静雪林微风声 | 冬林低频气流现场收音柔化处理 | CC0 1.0 |
| `hearth_fire.mp3` | 助眠舱叠加层：温暖壁炉柴火噼啪声 | `File:Campfire sound ambience.ogg` | CC BY 3.0 |
| `wind_chime.mp3` | 点头致意 / 微光正念 90s 走神轻叩泛音 | `File:Windglockenspiel.Koshi.ogg`（竹制 Koshi 风铃真实现场录音） | CC0 1.0 Public Domain |
| `distant_bell.mp3` | 小坐到点温和远钟提示（替代宗教颂钵） | `File:2010-12-05 Glocken.ogg`（900Hz 低通模拟隔水远传钟声） | CC BY-SA 3.0 |

---

## 3. 标准无缝循环复现脚本

见 [`scripts/build_media.sh`](./scripts/build_media.sh)。所有视频统一采用 `ffmpeg` 首尾 2 秒 `xfade=transition=fade` 交叉叠化、`-an` 音画分离与 `-movflags +faststart` 流式秒开封装。
