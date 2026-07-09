@echo off
chcp 65001 >nul
echo ===================================================
echo [왕초보 개발자] 80포트 웹 서버 가동 프로그램
echo ===================================================
echo.
echo * 중요: 포트 80 바인딩을 위해 본 스크립트도 '관리자 권한으로 실행'을 권장합니다.
echo.

:: 관리자 권한 체크 (안내용)
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo [경고] 관리자 권한이 아닙니다. 포트 80 실행 시 거부 오류가 날 수 있습니다.
    echo 문제 발생 시 창을 닫고 '마우스 우클릭 -> 관리자 권한으로 실행' 해주세요.
    echo.
)

:: 포트 80 사용 중인지 확인
netstat -ano | findstr :80 >nul
if %errorlevel% equ 0 (
    echo [경고] 이미 80 포트를 점유하고 있는 프로세스가 감지되었습니다!
    echo IIS 웹서버, Skype 또는 타 프로그램이 켜져 있으면 구동에 실패할 수 있습니다.
    echo.
)

echo 로컬 80 포트 웹서버 구동 환경 확인 중...

python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo.
    echo [Python 감지] 파이썬 내장 http.server를 사용해 80 포트로 사이트를 엽니다.
    echo 웹 브라우저를 열고 주소창에 'www.왕초보개발자.com'을 입력해 보세요!
    echo.
    echo (서버를 종료하려면 이 창에서 Ctrl + C 를 누르세요)
    python -m http.server 80
) else (
    npx --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo.
        echo [Node.js 감지] npx http-server를 사용해 80 포트로 사이트를 엽니다.
        echo 웹 브라우저를 열고 주소창에 'www.왕초보개발자.com'을 입력해 보세요!
        echo.
        echo (서버를 종료하려면 이 창에서 Ctrl + C 를 누르세요)
        npx http-server -p 80
    ) else (
        echo [오류] 시스템에 파이썬(Python) 및 Node.js가 모두 감지되지 않았습니다.
        echo 로컬 웹 서버 구동을 위해 파이썬이나 Node.js 중 하나를 설치해 주시길 바랍니다.
        echo.
        pause
    )
)
