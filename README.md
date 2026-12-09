# Modern Clock
심심할 때마다 천천히 개발하겠습니다.

접속 주소: [`https://keuheum.github.io/modern-clock`](https://keuheum.github.io/modern-clock)



Feature
---
- 현재 날짜와 시간을 표시합니다.
- 매일 자정부터 3분간 컨페티가 날립니다.
- 혹은 시간을 클릭하시면 컨페티가 날립니다.

Preview
---
<div align="center">
  <a href="https://keuheum.github.io/modern-clock">
    <img src="preview/screenshot_snow.png" alt="Snow effect preview">
  </a>
  <figcaption>&lt;Snow effect preview&gt;</figcaption>
</div>
<br>
<div align="center">
  <a href="https://keuheum.github.io/modern-clock">
    <img src="preview/screenshot_confetti.png" alt="Confetti effect preview">
  </a>
  <figcaption>&lt;Confetti effect preview&gt;</figcaption>
</div>

Changes
---
- 기능별 파일 분리 및 가독성 개선
- module 타입으로 개발

Development
---
- 개발할 때 웹서버를 열어야 CORS 오류 없이 js 파일을 불러올 수 있습니다.
- 접속 주소: [http://localhost](http://localhost)
```cmd
python -m http.server 80
```
