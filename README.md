# OCI-was-server
Oracle Cloud backend server
Oracle Cloud DB와 WAS 서버 연결 가이드 (상세 버전)
1. Oracle Instant Client 설치 및 환경 설정
1-1. Instant Client 다운로드
Oracle 공식 페이지에서 Instant Client Basic 패키지를 다운로드합니다:
Oracle Instant Client 다운로드

서버 내 프로젝트 디렉토리로 다운로드 파일을 옮기고 압축을 풉니다.

bash
복사
편집
# 예시: Backend 폴더 내에서 작업
unzip instantclient-basic-linux.x64-21.19.0.0.0dbru.zip -d instantclient_21_19
1-2. 시스템 필수 라이브러리 설치 (Ubuntu 예시)
bash
복사
편집
sudo apt update
sudo apt install libaio1
1-3. 환경변수 설정
bash
복사
편집
export LD_LIBRARY_PATH=/home/ubuntu/Backend/instantclient_21_19/instantclient_21_19:$LD_LIBRARY_PATH
이 설정을 ~/.bashrc 또는 ~/.profile에 추가해 재로그인 시에도 유지할 수 있습니다.

2. Wallet 파일 다운로드 및 구성
2-1. Oracle Cloud 콘솔에서 Wallet 다운로드
Oracle Cloud Autonomous Database 인스턴스 화면에서 DB 접속 → Wallet 다운로드 메뉴를 클릭합니다.

Wallet은 데이터베이스 접속을 위한 인증서와 키 파일들을 포함합니다.

2-2. WAS 서버에 Wallet 업로드 및 압축 해제
Wallet ZIP 파일을 WAS 서버 프로젝트 폴더(예: /home/ubuntu/Backend/Wallet_ssalDB)로 업로드 합니다.

압축 해제

bash
복사
편집
unzip Wallet_ssalDB.zip -d Wallet_ssalDB
압축이 풀린 디렉토리에 cwallet.sso, tnsnames.ora, sqlnet.ora 등 파일들이 있어야 합니다.

3. Node.js Oracle DB 드라이버 설정 및 연결
3-1. Oracle Instant Client 라이브러리 경로 지정 (코드 내)
javascript
복사
편집
const oracledb = require('oracledb');
const path = require('path');

oracledb.initOracleClient({
  libDir: path.resolve(__dirname, 'instantclient_21_19/instantclient_21_19')
});
3-2. DB 연결 시 Wallet 경로 포함하기
javascript
복사
편집
const connection = await oracledb.getConnection({
  user: 'admin',
  password: 'your_password',
  connectString: `(DESCRIPTION=
    (ADDRESS=(PROTOCOL=tcps)(HOST=adb.ap-chuncheon-1.oraclecloud.com)(PORT=1522))
    (CONNECT_DATA=(SERVICE_NAME=gdf661e65c268cb_ssaldb_medium.adb.oraclecloud.com))
    (SECURITY=(MY_WALLET_DIRECTORY=${path.resolve('Wallet_ssalDB')}))
  )`
});
MY_WALLET_DIRECTORY에는 Wallet 압축을 푼 폴더 절대 경로를 넣어야 하며, 인증서들이 이 경로에 있어야 합니다.

4. 요약 및 주의사항
Instant Client: Oracle DB 접속에 필요한 라이브러리. 프로젝트 내에 두고 libDir에 경로 지정 필요.

Wallet: 인증서, 키파일 포함. 절대경로로 지정하고 압축을 푼 상태여야 함.

환경 변수: LD_LIBRARY_PATH에 Instant Client 경로를 추가해 시스템에서 라이브러리를 찾게 해야 함.

필수 라이브러리 설치: libaio1 등 Instant Client 의존 패키지 반드시 설치.

비밀번호, 접속 주소: Oracle Cloud DB 콘솔에서 정확한 값을 확인 후 사용.
