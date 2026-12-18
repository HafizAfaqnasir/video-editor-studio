# Dot-source before any npm / uv / pip / model download:  . F:\video-editor\tools\f-drive-env.ps1
# Keeps every cache and temp folder on F: (C: is almost full). Same folders as tools/common.py.
$c = "F:\video-editor\cache"
$env:HF_HOME = "$c\hf"; $env:TORCH_HOME = "$c\torch"; $env:XDG_CACHE_HOME = "$c\xdg"
$env:TEMP = "$c\tmp"; $env:TMP = "$c\tmp"
$env:UV_CACHE_DIR = "$c\uv"; $env:UV_PYTHON_INSTALL_DIR = "$c\uv-python"; $env:UV_LINK_MODE = "copy"
$env:npm_config_cache = "$c\npm"; $env:PUPPETEER_CACHE_DIR = "$c\puppeteer"
$env:PIP_CACHE_DIR = "$c\pip"; $env:MODELSCOPE_CACHE = "$c\modelscope"
$env:PLAYWRIGHT_BROWSERS_PATH = "$c\playwright"
$env:PLAYWRIGHT_CHROME = "$c\puppeteer\chrome\win64-158.0.8127.88\chrome-win64\chrome.exe"  # lemo-opuscar renderer (its own headless-shell download kept timing out)
$env:NODE_PATH = "F:\video-editor\tools\pw-shim;F:\video-editor\repos\pdf-skills\node\node_modules"  # playwright + axe-core for cth-animate, awwwards, jury
$env:BLUEPRINT_ASSETS = "F:\video-editor\cache\blueprint\polyhaven"
$env:IMPECCABLE_HOME = "F:\video-editor\cache\impeccable"
$env:Path = "F:\video-editor\tools\bin;F:\video-editor\repos\pdf-skills\node\node_modules\.bin;$env:Path"  # cad, playwright-cli
$env:UV_TOOL_DIR = "F:\video-editor\cache\uv-tools"; $env:UV_TOOL_BIN_DIR = "F:\video-editor\tools\bin"; $env:CRAWL4_AI_BASE_DIRECTORY = "F:\video-editor\cache\crawl4ai"
$env:PLAYWRIGHT_MCP_EXECUTABLE_PATH = $env:PLAYWRIGHT_CHROME  # playwright-cli
