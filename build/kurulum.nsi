Unicode true
!include MUI2.nsh
!include x64.nsh
!include FileFunc.nsh
!addplugindir /x86-unicode "eklenti"
!ifndef SURUM
  !error "SURUM verilmedi"
!endif
Var GUNC
!define AD "Basamak"
!define REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\Basamak"
Name "${AD}"
OutFile "..\dist\Basamak-Kurulum-${SURUM}.exe"
InstallDir "$LOCALAPPDATA\Programs\Basamak"
InstallDirRegKey HKCU "Software\Basamak" "Klasor"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 64
BrandingText "Basamak ${SURUM}"
VIProductVersion "${SURUM}.0"
VIAddVersionKey /LANG=1055 "ProductName" "Basamak"
VIAddVersionKey /LANG=1055 "FileDescription" "Basamak kurulumu"
VIAddVersionKey /LANG=1055 "FileVersion" "${SURUM}"
VIAddVersionKey /LANG=1055 "LegalCopyright" "Basamak"
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_WELCOMEFINISHPAGE_BITMAP "side.bmp"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "side.bmp"
!define MUI_WELCOMEPAGE_TITLE "Basamak'a hoş geldin"
!define MUI_WELCOMEPAGE_TEXT "Bu sihirbaz, DGS çalışma uygulaman Basamak'ı bilgisayarına kuracak.$\r$\n$\r$\nDaha önce kurduysan ilerlemen ve ayarların korunur.$\r$\n$\r$\nDevam etmek için İleri'ye bas."
!define MUI_FINISHPAGE_TITLE "Basamak hazır"
!define MUI_FINISHPAGE_TEXT "Kurulum tamamlandı. İlerlemen ve ayarların korunur."
!define MUI_FINISHPAGE_RUN "$INSTDIR\Basamak.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Basamak'ı şimdi aç"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!define MUI_COMPONENTSPAGE_NODESC
!insertmacro MUI_PAGE_COMPONENTS
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Turkish"
Function .onInit
  StrCpy $GUNC 0
  ${GetParameters} $0
  ClearErrors
  ${GetOptions} $0 "/GUNCELLE" $1
  ${IfNot} ${Errors}
    StrCpy $GUNC 1
    SetSilent silent
    Banner::show /set 76 "Basamak güncelleniyor" "Uygulama birazdan yeniden açılacak."
  ${EndIf}
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "Basamak 64 bit Windows 10 veya üzeri gerektirir."
    Abort
  ${EndIf}
FunctionEnd
!macro KAPAT
  StrCpy $R9 0
  tekrar:
  nsExec::ExecToStack `"$SYSDIR\cmd.exe" /c tasklist /FI "IMAGENAME eq Basamak.exe" /FI "USERNAME eq %USERNAME%" | "$SYSDIR\find.exe" "Basamak.exe"`
  Pop $0
  Pop $1
  StrCmp $0 "0" 0 devam
  IntOp $R9 $R9 + 1
  Sleep 1000
  IntCmp $R9 15 0 tekrar 0
  MessageBox MB_OKCANCEL|MB_ICONEXCLAMATION "Basamak şu an açık. Uygulamayı kapatıp Tamam'a bas." IDOK tekrar
  Abort
  devam:
!macroend
Section "Basamak" ANA
  SectionIn RO
  !insertmacro KAPAT
  SetOutPath "$INSTDIR"
  File /r "..\dist\win-unpacked\*.*"
  WriteUninstaller "$INSTDIR\Basamak Kaldır.exe"
  CreateShortCut "$SMPROGRAMS\Basamak.lnk" "$INSTDIR\Basamak.exe"
  WinShell::SetLnkAUMI "$SMPROGRAMS\Basamak.lnk" "com.basamak.dgs"
  WriteRegStr HKCU "Software\Basamak" "Klasor" "$INSTDIR"
  WriteRegStr HKCU "${REG}" "DisplayName" "Basamak"
  WriteRegStr HKCU "${REG}" "DisplayVersion" "${SURUM}"
  WriteRegStr HKCU "${REG}" "Publisher" "Basamak"
  WriteRegStr HKCU "${REG}" "DisplayIcon" "$INSTDIR\Basamak.exe"
  WriteRegStr HKCU "${REG}" "UninstallString" '"$INSTDIR\Basamak Kaldır.exe"'
  WriteRegDWORD HKCU "${REG}" "EstimatedSize" 320000
  WriteRegDWORD HKCU "${REG}" "NoModify" 1
  WriteRegDWORD HKCU "${REG}" "NoRepair" 1
SectionEnd
Section "Masaüstü kısayolu" MASA
  ; güncellemede, kullanıcı kısayolu sildiyse geri koyma
  StrCmp $GUNC 1 0 +2
  IfFileExists "$DESKTOP\Basamak.lnk" 0 masason
  CreateShortCut "$DESKTOP\Basamak.lnk" "$INSTDIR\Basamak.exe"
  WinShell::SetLnkAUMI "$DESKTOP\Basamak.lnk" "com.basamak.dgs"
  masason:
SectionEnd
Function .onInstSuccess
  ${If} $GUNC = 1
    Banner::destroy
    Exec '"$INSTDIR\Basamak.exe"'
  ${EndIf}
FunctionEnd
Function .onInstFailed
  ${If} $GUNC = 1
    Banner::destroy
    MessageBox MB_ICONSTOP "Güncelleme tamamlanamadı. Basamak'ı yeniden açıp tekrar dene."
  ${EndIf}
FunctionEnd
Section "Uninstall"
  !insertmacro KAPAT
  Delete "$DESKTOP\Basamak.lnk"
  Delete "$SMPROGRAMS\Basamak.lnk"
  ; yalnızca kurulan dosyalar silinir; başka bir klasöre kurulduysa oradaki diğer dosyalara dokunulmaz
  !include "silinecek.nsh"
  Delete "$INSTDIR\Basamak Kaldır.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${REG}"
  DeleteRegKey HKCU "Software\Basamak"
SectionEnd
