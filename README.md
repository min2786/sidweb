# SID (디자인 마케팅 회사) 웹사이트

Cloudflare Workers(정적 사이트)로 배포하는 회사 홈페이지입니다.

## 폴더 구조

```
public/        실제 사이트 파일 (이 폴더 안의 파일이 그대로 배포됨)
  index.html   메인 페이지
  style.css    디자인
  script.js    애니메이션, 문의폼 동작
  404.html     없는 주소로 들어왔을 때 페이지
wrangler.jsonc Cloudflare 설정
```

## 내용 바꾸기

- 문구, 연락처: `public/index.html`
- 색상: `public/style.css` 맨 위 `--c1`, `--c2`, `--c3`
- 파일을 고쳐서 GitHub에 올리면 Cloudflare가 자동으로 다시 배포합니다.

## 문의폼 설정

1. https://web3forms.com 에서 문의를 받을 이메일을 입력하고 Access Key를 받습니다.
2. `public/index.html`에서 `YOUR_WEB3FORMS_ACCESS_KEY`를 받은 키로 바꿉니다.
   (이 키는 공개돼도 되는 키라 코드에 넣어도 괜찮습니다.)
