# Cria o atalho "Prospector" na Area de Trabalho e no Menu Iniciar.
$ErrorActionPreference = 'Stop'
$dir = $PSScriptRoot
$bat = Join-Path $dir 'INICIAR-PROSPECTOR.bat'
$ico = Join-Path $dir 'prospector.ico'
$ws = New-Object -ComObject WScript.Shell

$lugares = @(
  [Environment]::GetFolderPath('Desktop'),
  [Environment]::GetFolderPath('Programs')
)
foreach ($pasta in $lugares) {
  $s = $ws.CreateShortcut((Join-Path $pasta 'Prospector.lnk'))
  $s.TargetPath = Join-Path $env:SystemRoot 'System32\cmd.exe'
  $s.Arguments = '/c ""' + $bat + '""'
  $s.WorkingDirectory = $dir
  $s.IconLocation = "$ico,0"
  $s.WindowStyle = 7   # janela preta minimizada
  $s.Description = 'Prospector - comercios sem site'
  $s.Save()
}
Write-Host ''
Write-Host '  Pronto! O atalho Prospector foi criado na Area de Trabalho e no Menu Iniciar.' -ForegroundColor Green
Write-Host ''
Write-Host '  Para colocar na barra de tarefas (la embaixo):'
Write-Host '    1. Aperte a tecla Windows e digite: Prospector'
Write-Host '    2. Clique com o botao direito nele'
Write-Host '    3. Clique em "Fixar na barra de tarefas"'
Write-Host ''
