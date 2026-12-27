# Lanceur Atelier Vinted Coud'Pouce
# Ouvre l'atelier dans une fenêtre Chrome (moitié gauche de l'écran)
# et Vinted « Vendre » dans une autre (moitié droite), comme deux vraies fenêtres.

$Atelier = 'https://syleexiq.github.io/coudpouce/vinted/#publier'
$Vinted  = 'https://www.vinted.fr/items/new'

Add-Type @"
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
public static class Fen {
  public delegate bool EnumProc(IntPtr h, IntPtr p);
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc f, IntPtr p);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern int GetWindowTextLength(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr a, int x, int y, int w, int ht, uint f);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  public static List<IntPtr> Chrome() {
    var l = new List<IntPtr>();
    EnumWindows((h, p) => {
      var s = new StringBuilder(64); GetClassName(h, s, 64);
      if (IsWindowVisible(h) && s.ToString() == "Chrome_WidgetWin_1" && GetWindowTextLength(h) > 0) l.Add(h);
      return true; }, IntPtr.Zero);
    return l;
  }
}
"@
[void][Fen]::SetProcessDPIAware()
Add-Type -AssemblyName System.Windows.Forms

# Chrome (ou Edge à défaut)
$nav = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
         "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
         "$env:LocalAppData\Google\Chrome\Application\chrome.exe",
         "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $nav) { [System.Windows.Forms.MessageBox]::Show("Chrome est introuvable sur ce poste.", "Atelier Vinted"); exit 1 }

function Ouvrir($url) {
  $avant = [Fen]::Chrome()
  Start-Process $nav -ArgumentList '--new-window', $url
  for ($i = 0; $i -lt 50; $i++) {          # attend la nouvelle fenêtre (10 s max)
    Start-Sleep -Milliseconds 200
    $nv = [Fen]::Chrome() | Where-Object { $avant -notcontains $_ }
    if ($nv) { return @($nv)[0] }
  }
  return [IntPtr]::Zero
}

# moitiés de l'écran principal, sans la barre des tâches
$z = [System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea
$m = [int]($z.Width / 2)

$g = Ouvrir $Atelier
$d = Ouvrir $Vinted
foreach ($p in @(@($g, $z.Left), @($d, $z.Left + $m))) {
  if ($p[0] -ne [IntPtr]::Zero) {
    [void][Fen]::ShowWindow($p[0], 9)       # sort de l'état agrandi
    [void][Fen]::SetWindowPos($p[0], [IntPtr]::Zero, $p[1], $z.Top, $m, $z.Height, 0x0040)
  }
}
if ($g -ne [IntPtr]::Zero) { [void][Fen]::SetForegroundWindow($g) }
