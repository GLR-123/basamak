Unicode true
!include MUI2.nsh
!include x64.nsh
!include FileFunc.nsh
!addplugindir /x86-unicode "eklenti"
!ifndef SURUM
  !error "SURUM verilmedi"
!endif
Var GUNC
; Görünen ad Etap DGS. Basamak.exe, klasör, kayıt anahtarı ve kurulum dosyasının adı bilerek eski: güncelleme ve kayıtlar bunlara bağlı.
!define AD "Etap DGS"
!define REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\Basamak"
Name "${AD}"
OutFile "..\dist\Basamak-Kurulum-${SURUM}.exe"
InstallDir "$LOCALAPPDATA\Programs\Basamak"
InstallDirRegKey HKCU "Software\Basamak" "Klasor"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 64
BrandingText "Etap DGS ${SURUM}"
VIProductVersion "${SURUM}.0"
VIAddVersionKey /LANG=1055 "ProductName" "Etap DGS"
VIAddVersionKey /LANG=1055 "FileDescription" "Etap DGS kurulumu"
VIAddVersionKey /LANG=1055 "FileVersion" "${SURUM}"
VIAddVersionKey /LANG=1055 "LegalCopyright" "Etap DGS"
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_WELCOMEFINISHPAGE_BITMAP "side.bmp"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "side.bmp"
!define MUI_WELCOMEPAGE_TITLE "Etap DGS'ye hoş geldin"
!define MUI_WELCOMEPAGE_TEXT "Bu sihirbaz, DGS çalışma uygulaman Etap DGS'yi bilgisayarına kuracak.$\r$\n$\r$\nDaha önce kurduysan ilerlemen ve ayarların korunur.$\r$\n$\r$\nDevam etmek için İleri'ye bas."
!define MUI_FINISHPAGE_TITLE "Etap DGS hazır"
!define MUI_FINISHPAGE_TEXT "Kurulum tamamlandı. İlerlemen ve ayarların korunur."
!define MUI_FINISHPAGE_RUN "$INSTDIR\Basamak.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Etap DGS'yi şimdi aç"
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
    Banner::show /set 76 "Etap DGS güncelleniyor" "Uygulama birazdan yeniden açılacak."
  ${EndIf}
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "Etap DGS 64 bit Windows 10 veya üzeri gerektirir."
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
  MessageBox MB_OKCANCEL|MB_ICONEXCLAMATION "Etap DGS şu an açık. Uygulamayı kapatıp Tamam'a bas." IDOK tekrar
  Abort
  devam:
!macroend
; Windows simgeleri dosya yoluna göre önbellekte tutar; Basamak.exe'nin adı değişmediği için kısayollar eski simgede kalıyordu.
; Simge bu yüzden ayrı bir dosyadan gösterilir. Simge yeniden değişirse bu dosyanın adı da değişmeli.
!define SIMGE "$INSTDIR\etap-dgs.ico"
!macro KISAYOL YOL
  CreateShortCut "${YOL}" "$INSTDIR\Basamak.exe" "" "${SIMGE}" 0
  WinShell::SetLnkAUMI "${YOL}" "com.basamak.dgs"
!macroend
; görev çubuğuna sabitlenmiş kısayol varsa simgesini yeniler; yoksa eklemez
!macro SABIT AD_
  ${If} ${FileExists} "${GOREV}\${AD_}.lnk"
    !insertmacro KISAYOL "${GOREV}\${AD_}.lnk"
  ${EndIf}
!macroend
!define GOREV "$APPDATA\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar"
Section "Etap DGS" ANA
  SectionIn RO
  !insertmacro KAPAT
  SetOutPath "$INSTDIR"
  File /r "..\dist\win-unpacked\*.*"
  File "/oname=etap-dgs.ico" "icon.ico"
  WriteUninstaller "$INSTDIR\Basamak Kaldır.exe"
  Delete "$SMPROGRAMS\Basamak.lnk"
  !insertmacro KISAYOL "$SMPROGRAMS\Etap DGS.lnk"
  !insertmacro SABIT "Basamak"
  !insertmacro SABIT "Etap DGS"
  WriteRegStr HKCU "Software\Basamak" "Klasor" "$INSTDIR"
  WriteRegStr HKCU "${REG}" "DisplayName" "Etap DGS"
  WriteRegStr HKCU "${REG}" "DisplayVersion" "${SURUM}"
  WriteRegStr HKCU "${REG}" "Publisher" "Etap DGS"
  WriteRegStr HKCU "${REG}" "DisplayIcon" "${SIMGE}"
  WriteRegStr HKCU "${REG}" "UninstallString" '"$INSTDIR\Basamak Kaldır.exe"'
  WriteRegDWORD HKCU "${REG}" "EstimatedSize" 320000
  WriteRegDWORD HKCU "${REG}" "NoModify" 1
  WriteRegDWORD HKCU "${REG}" "NoRepair" 1
SectionEnd
Section "Masaüstü kısayolu" MASA
  ; güncellemede, kullanıcı kısayolu sildiyse geri koyma
  StrCmp $GUNC 1 0 masakoy
  IfFileExists "$DESKTOP\Basamak.lnk" masakoy 0
  IfFileExists "$DESKTOP\Etap DGS.lnk" 0 masason
  masakoy:
  Delete "$DESKTOP\Basamak.lnk"
  !insertmacro KISAYOL "$DESKTOP\Etap DGS.lnk"
  masason:
SectionEnd
Function .onInstSuccess
  ; SHCNE_ASSOCCHANGED: Windows simgeleri yeniden okusun
  System::Call "shell32::SHChangeNotify(i 0x08000000, i 0x1000, p 0, p 0)"
  ${If} $GUNC = 1
    Banner::destroy
    Exec '"$INSTDIR\Basamak.exe"'
  ${EndIf}
FunctionEnd
Function .onInstFailed
  ${If} $GUNC = 1
    Banner::destroy
    MessageBox MB_ICONSTOP "Güncelleme tamamlanamadı. Etap DGS'yi yeniden açıp tekrar dene."
  ${EndIf}
FunctionEnd
Section "Uninstall"
  !insertmacro KAPAT
  Delete "$DESKTOP\Etap DGS.lnk"
  Delete "$SMPROGRAMS\Etap DGS.lnk"
  ; yalnızca kurulan dosyalar silinir; başka bir klasöre kurulduysa oradaki diğer dosyalara dokunulmaz
  !include "silinecek.nsh"
  Delete "$INSTDIR\etap-dgs.ico"
  Delete "$INSTDIR\Basamak Kaldır.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${REG}"
  DeleteRegKey HKCU "Software\Basamak"
SectionEnd
