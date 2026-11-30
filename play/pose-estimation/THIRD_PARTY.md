# 使用しているライブラリ・モデル・映像

- TensorFlow.js（`lib/tf.min.js`）：The TensorFlow Authors、Apache License 2.0。https://github.com/tensorflow/tfjs
- MoveNet SinglePose Lightning（`models/pose_model.js`）：Google / TensorFlow、Apache License 2.0。入力192×192・17点。組体操のWeb版で使用している同じローカルモデルを再利用。https://www.tensorflow.org/hub/tutorials/movenet
- Apache License 2.0 の全文：`licenses/Apache-2.0.txt`
- サンプル（`assets/sample-comparison.mp4`）：Antoni Shkraba / Pexels #7571381、Pexels License。https://www.pexels.com/video/video-of-a-man-dancing-7571381/ / https://www.pexels.com/license/

サンプルは、フリー素材を8秒に切り出してMATLABの処理結果と左右に並べ、作者名・条件を表示した比較映像です。未加工の素材を単体で配布していません。Web版はこの比較映像の入力側を切り出してMoveNetで再推定します。MATLABのYOLOv4＋HRNetによる結果とWeb版の結果は異なります。
