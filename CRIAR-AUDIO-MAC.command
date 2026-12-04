#!/bin/bash
cd "$(dirname "$0")"
echo "=== Criar o curso em MP3 (precisa de internet) ==="
python3 -m pip install --upgrade edge-tts imageio-ffmpeg
python3 gerar_audio.py --backend edge --licoes 1-126
python3 gerar_audio.py --backend edge --palavras
echo "Pronto. Os ficheiros MP3 estao na pasta audio."
