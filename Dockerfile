# 베이스 이미지 (Node.js 18 사용)
FROM node:18

# 작업 디렉터리 생성
WORKDIR /usr/src/app

# package.json과 package-lock.json 복사 (있다면)
COPY package*.json ./

# 의존성 설치
RUN npm install

# 소스 복사
COPY . .

# 앱이 5000포트에서 동작함 명시
EXPOSE 5000

# 서버 시작 명령어
CMD ["node", "server.js"]


