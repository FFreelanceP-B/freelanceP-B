for ($i = 1; $i -le 60; $i++) {
    $srcIdx = $i * 3
    $src = "d:\freelance\ezgif-5da666e8c58ad0e3-jpg\ezgif-frame-{0:D3}.jpg" -f $srcIdx
    $dest = "d:\freelance\portfolio\public\frames\frame-{0:D3}.jpg" -f $i
    if (Test-Path $src) {
        Copy-Item $src $dest
    }
}
Write-Host "Done copying frames"
