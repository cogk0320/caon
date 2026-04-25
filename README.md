# 카온 (Caon) — 장기렌트카 투명 견적 플랫폼

장기렌트카 모집인 수수료 없이 투명하게 비교하는 서비스.

## 배포 순서

### 1. GitHub에 올리기
이 폴더 전체를 GitHub 레포(caon)에 드래그앤드롭

### 2. Vercel 연결
1. vercel.com 로그인
2. "Add New Project" 클릭
3. GitHub에서 caon 레포 선택
4. Framework: Next.js (자동 감지됨)
5. "Deploy" 클릭

### 3. 환경변수 설정 (중요!)
Vercel 프로젝트 → Settings → Environment Variables
- Key: ANTHROPIC_API_KEY
- Value: sk-ant-로 시작하는 키

### 4. 도메인 연결
Vercel 프로젝트 → Settings → Domains
- caon.ink 입력
- Namecheap DNS 설정 (Vercel이 안내해줌)

## 차량 이미지 추가 방법
CARS 배열 각 항목에 imageUrl 필드 추가:
```
{ id: 1, ..., imageUrl: 'https://실제이미지URL.jpg' }
```

## 로컬 개발
```bash
npm install
cp .env.example .env.local
# .env.local에 실제 API 키 입력
npm run dev
```
