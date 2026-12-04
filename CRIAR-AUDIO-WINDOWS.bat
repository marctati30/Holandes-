@echo off
chcp 65001 >nul
echo === Criar o curso em MP3 (precisa de internet) ===
where py >nul 2>nul
if errorlevel 1 (
  echo Primeiro instala o Python em python.org e marca "Add Python to PATH". Depois abre este ficheiro outra vez.
  pause
  exit /b
)
py -m pip install --upgrade edge-tts imageio-ffmpeg
py gerar_audio.py --backend edge --licoes 1-126
py gerar_audio.py --backend edge --palavras
echo.
echo Pronto. Os ficheiros MP3 estao na pasta "audio".
pause
