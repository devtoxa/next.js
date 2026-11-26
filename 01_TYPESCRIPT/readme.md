## 기본 원리 익히기: tsc 컴파일러 직접 사용
번들러 없이 순수 TypeScript 컴파일러만 사용하여 수동으로 변환하는 방식입니다.

### TypeScript 설치. Node.js가 설치된 상태에서 터미널에 입력합니다
```
bash
npm install -g typescript
```

### 파일 작성. 같은 폴더에 두 파일을 만듭니다.
1. index.ts
```
const title = document.getElementById('title');
if (title) {
  title.textContent = 'TypeScript 실행 성공!';
}
```
2.index.html ((주의: .ts가 아닌 변환될 .js 파일을 연결합니다)
```
<!DOCTYPE html>
<html lang="ko">
<body>
  <h1 id="title">로딩 중...</h1>
  <script src="./index.js"></script>
</body>
</html>
```

3. 컴파일 및 실행
```
• 터미널에서 tsc index.ts를 입력하면 같은 위치에 index.js가 생성됩니다.
• 코드를 수정할 때마다 자동 변환하려면 tsc -w index.ts (Watch 모드)를 실행.
• 이후 index.html 파일을 브라우저로 열거나 VS Code의 Live Server 확장 프로그램으로 실행
```
