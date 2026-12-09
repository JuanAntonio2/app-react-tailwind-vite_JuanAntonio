if ($args.Length -eq 0) {
    Write-Host "Error: Es necesario etiquetar el commit" -BackgroundColor Red
    exit 1
}

$mensaje = $args -join " "

git add .
git commit -m "$mensaje"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: No se ha podido hacer el commit." -BackgroundColor Red
    exit 1
}

git push
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: No se han podido subir los cambios." -BackgroundColor Red
    exit 1
}

Write-Host "Cambios subidos al repositorio GitHub." -BackgroundColor Green
