$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$localDirectory = Join-Path $projectRoot '.local'
$archive = Join-Path $localDirectory 'mariadb.zip'
$databaseDirectory = Join-Path $localDirectory 'mariadb-11.8.10-winx64'
$dataDirectory = Join-Path $localDirectory 'db-data'
$databaseExe = Join-Path $databaseDirectory 'bin/mariadbd.exe'

if (!(Test-Path -LiteralPath $databaseExe)) {
    if (!(Test-Path -LiteralPath $archive)) { throw 'Download the MariaDB archive to .local/mariadb.zip first. See BACKEND_SETUP.md.' }
    $expectedHash = '05d04b46763ea3dc9111bfc82dc061e0a158c682a73d31ba34b13f2653c88d17'
    if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant() -ne $expectedHash) {
        throw 'MariaDB archive SHA-256 verification failed.'
    }
    Expand-Archive -LiteralPath $archive -DestinationPath $localDirectory
}

& node.exe (Join-Path $PSScriptRoot 'configure-local-db.cjs') --prepare
if ($LASTEXITCODE -ne 0) { throw 'Backend configuration failed.' }

if (!(Test-Path -LiteralPath (Join-Path $dataDirectory 'mysql'))) {
    $config = Get-Content -LiteralPath (Join-Path $localDirectory 'db-admin.json') -Raw | ConvertFrom-Json
    & (Join-Path $databaseDirectory 'bin/mariadb-install-db.exe') "--datadir=$dataDirectory" "--password=$($config.rootPassword)" '--port=3307'
    if ($LASTEXITCODE -ne 0) { throw 'Database initialization failed.' }
}

& (Join-Path $PSScriptRoot 'start-backend.ps1') -DatabaseOnly
& node.exe (Join-Path $PSScriptRoot 'configure-local-db.cjs')
if ($LASTEXITCODE -ne 0) { throw 'Database provisioning failed.' }

Push-Location (Join-Path $projectRoot 'backend')
try {
    & node.exe setup.js
    if ($LASTEXITCODE -ne 0) { throw 'Database schema setup failed.' }
} finally {
    Pop-Location
}
Write-Host 'Setup complete. Run scripts/start-backend.ps1.'
