# 小克 Live2D Studio（半身）

- `studio/`：基于 [LangCore Live2D Studio](https://github.com/Misakago/langcore-live2d-studio)（Misakago，AGPL-3.0）修改的网页 Live2D 引擎。改动：换成小克角色包、去掉原作品牌与示例角色、加像素化开关、调整半身镜头。按 AGPL-3.0 公开源码。
- `pipeline/`：ChatGPT 生成的正面主图与分层图（`sheets/`），以及把分层图切成部件、生成 `rig.json` 的脚本 `build_pack.py`。
- 原项目自带的语核酱 / 大肥鱼角色素材（CC BY-NC-ND 4.0）没有包含在这里。
