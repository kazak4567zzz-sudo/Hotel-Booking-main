param([switch]$DatabaseOnly)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$localDirectory = Join-Path $projectRoot '.local'
$databaseDirectory = Join-Path $localDirectory 'mariadb-11.8.10-winx64'
$dataDirectory = Join-Path $localDirectory 'db-data'
$databaseExe = Join-Path $databaseDirectory 'bin/mariadbd.exe'

if (!(Test-Path -LiteralPath $databaseExe) -or !(Test-Path -LiteralPath (Join-Path $dataDirectory 'my.ini'))) {
    throw 'Local database is not initialized. See BACKEND_SETUP.md.'
}

function Test-LocalPort([int]$Port) {
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $task = $client.ConnectAsync('127.0.0.1', $Port)
        return ($task.Wait(500) -and $client.Connected)
    } catch {
        return $false
    } finally {
        $client.Dispose()
    }
}

if (!(Test-LocalPort 3307)) {
    $databaseArguments = @(
        ('--defaults-file="' + (Join-Path $dataDirectory 'my.ini') + '"'),
        '--bind-address=127.0.0.1',
        '--port=3307',
        '--character-set-server=utf8mb4',
        '--collation-server=utf8mb4_unicode_ci',
        '--console'
    )
    $databaseProcess = Start-Process -FilePath $databaseExe -ArgumentList $databaseArguments `
        -WorkingDirectory $databaseDirectory -WindowStyle Hidden -PassThru `
        -RedirectStandardOutput (Join-Path $localDirectory 'database.stdout.log') `
        -RedirectStandardError (Join-Path $localDirectory 'database.stderr.log')
    $databaseProcess.Id | Set-Content (Join-Path $localDirectory 'database.pid')
    for ($attempt = 0; $attempt -lt 40; $attempt++) {
        if (Test-LocalPort 3307) { break }
        if ($databaseProcess.HasExited) { throw 'Database failed to start. Check .local/database.stderr.log.' }
        Start-Sleep -Milliseconds 250
    }
    if (!(Test-LocalPort 3307)) { throw 'Database did not become ready on port 3307.' }
}
Write-Host 'Database: 127.0.0.1:3307'

if ($DatabaseOnly) { return }

if (!(Test-LocalPort 5000)) {
    $backendDirectory = Join-Path $projectRoot 'backend'
    $nodeExe = (Get-Command node.exe).Source
    $backendProcess = Start-Process -FilePath $nodeExe -ArgumentList 'server.js' `
        -WorkingDirectory $backendDirectory -WindowStyle Hidden -PassThru `
        -RedirectStandardOutput (Join-Path $localDirectory 'backend.stdout.log') `
        -RedirectStandardError (Join-Path $localDirectory 'backend.stderr.log')
    $backendProcess.Id | Set-Content (Join-Path $localDirectory 'backend.pid')
}

for ($attempt = 0; $attempt -lt 40; $attempt++) {
    try {
        $health = Invoke-RestMethod -Uri 'http://localhost:5000/health' -TimeoutSec 2
        if ($health.database -eq 'connected') {
            Write-Host 'Backend ready: http://localhost:5000'
            return
        }
    } catch { }
    Start-Sleep -Milliseconds 250
}
throw 'Backend health check failed. Check .local/backend.stderr.log.'
