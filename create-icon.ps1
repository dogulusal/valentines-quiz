Add-Type -AssemblyName System.Drawing

$width = 512
$height = 512
$filename = "icon-512.png"

$bmp = New-Object System.Drawing.Bitmap $width, $height
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.Color]::FromArgb(26, 0, 17))

# Create a gradient brush
$rect = New-Object System.Drawing.Rectangle 0, 0, $width, $height
$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, 
    [System.Drawing.Color]::FromArgb(45, 10, 46), 
    [System.Drawing.Color]::FromArgb(26, 0, 17), 
    [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal

$g.FillRectangle($brush, $rect)

# Draw Heart
$heartBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 107, 149))
$path = New-Object System.Drawing.Drawing2D.GraphicsPath

# Heart coordinates roughly centered
$path.AddBezier(256, 150, 150, 50, 50, 150, 256, 400)
$path.AddBezier(256, 400, 462, 150, 362, 50, 256, 150)

$g.FillPath($heartBrush, $path)

# Draw '?'
$font = New-Object System.Drawing.Font "Arial", 120, [System.Drawing.FontStyle]::Bold
$textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$stringFormat = New-Object System.Drawing.StringFormat
$stringFormat.Alignment = [System.Drawing.StringAlignment]::Center
$stringFormat.LineAlignment = [System.Drawing.StringAlignment]::Center

$g.DrawString("?", $font, $textBrush, $rect, $stringFormat)

$bmp.Save($filename, [System.Drawing.Imaging.ImageFormat]::Png)
Write-Output "Generated $filename"
