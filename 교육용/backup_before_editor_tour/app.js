/* -------------------------------------------------------------
 * 왕초보 개발자 튜토리얼 엔진 (40대 과목 & 전원 실습 에디터 카드 탑재 버전)
 * ------------------------------------------------------------- */

// --- 1. Massive Subject Database (Every Single Chapter has a Try-It-Yourself Code Card!) ---
const TEXTBOOK = [
  // ==================== [ 1. HTML ] ====================
  {
    courseId: "html",
    courseTitle: "HTML",
    chapters: [
      {
        id: "html-home",
        title: "HTML 홈",
        theoryHTML: `
          <h1>HTML5 학습 가이드</h1>
          <p>웹 페이지를 제작하기 위한 가장 밑바닥 지식인 **HTML(HyperText Markup Language)** 공부에 오신 것을 환영합니다!</p>
          <p>HTML은 프로그래밍 언어가 아니라, 웹페이지의 뼈대와 문장 구조를 나타내는 **'마크업 언어'**입니다. 브라우저는 우리가 작성한 HTML 코드를 해석하여 사람이 읽기 좋게 그려줍니다.</p>
          
          <div class="example-card">
            <div class="example-title">HTML 기본 실습 구조</div>
            <div class="example-body"><pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;나의 첫 홈페이지&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

  &lt;h1&gt;초보 개발자의 첫 코딩 제목&lt;/h1&gt;
  &lt;p&gt;여기에 본문을 타이핑하면 실시간으로 오른쪽 창에 반영됩니다.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-intro",
        title: "HTML 소개와 원리",
        theoryHTML: `
          <h1>HTML 소개와 동작 원리</h1>
          <p>우리가 매일 마주하는 네이버, 구글 등의 모든 웹 사이트는 내부적으로 HTML 문서로 구성되어 있습니다.</p>
          <h2>마크업 언어란 무엇인가요?</h2>
          <p>예를 들어, 워드 프로세서에서는 글자를 긁어서 <strong>굵게</strong> 만들거나 <em>기울임</em> 처리를 하지만, 텍스트 형태의 컴퓨터 코드에서는 태그(Tag)라는 꼬리표를 달아 이를 명시합니다.</p>
          <p><code>&lt;strong&gt;중요한 글&lt;/strong&gt;</code> 처럼 꺾쇠 괄호로 묶인 꼬리표가 바로 <strong>태그(Tag)</strong>입니다.</p>

          <div class="example-card">
            <div class="example-title">마크업 굵게/기울임 실습</div>
            <div class="example-body"><pre><code>&lt;p&gt;기본 글씨입니다.&lt;/p&gt;
&lt;p&gt;&lt;strong&gt;굵게 표시하고 싶은 문장&lt;/strong&gt;입니다.&lt;/p&gt;
&lt;p&gt;&lt;em&gt;이탤릭체로 누운 글씨&lt;/em&gt;입니다.&lt;/p&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-basic",
        title: "HTML 기본 필수 태그",
        theoryHTML: `
          <h1>HTML 기본 필수 태그 알아보기</h1>
          <p>가장 자주 쓰이는 제목, 문단, 강제 줄바꿈 태그를 공부합니다.</p>
          <h2>1. 제목 태그 (&lt;h1&gt; ~ &lt;h6&gt;)</h2>
          <p>Heading의 약자로, 검색 엔진이 문서의 핵심 키워드를 파악하는 기준이 되므로 중요도 순서에 맞춰 사용해야 합니다.</p>
          <h2>2. 문단 태그 (&lt;p&gt;)</h2>
          <p>Paragraph의 약자로, 한 줄의 긴 줄글을 하나의 독립된 문단으로 감쌀 때 사용합니다.</p>

          <div class="example-card">
            <div class="example-title">제목과 문단 실습</div>
            <div class="example-body"><pre><code>&lt;h1&gt;대주제 제목&lt;/h1&gt;
&lt;p&gt;여기에 본문 설명을 적습니다.&lt;/p&gt;
&lt;h2&gt;서브 소주제 제목&lt;/h2&gt;
&lt;p&gt;서브 문단을 아래에 작성해 봅니다.&lt;/p&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-elements",
        title: "HTML 요소와 중첩",
        theoryHTML: `
          <h1>HTML 요소 (Elements) 구조</h1>
          <p>태그는 열었으면 반드시 닫아야 하는 쌍으로 구성되는 경우가 대다수입니다.</p>
          <div class="diagram-box">
  시작 태그         내용물 (Content)        종료 태그
┌────────────┐  ┌───────────────────────┐  ┌─────────────┐
│  &lt;p&gt;       │  │  여기에 글을 씁니다.  │  │  &lt;/p&gt;       │
└────────────┘  └───────────────────────┘  └─────────────┘</div>

          <div class="example-card">
            <div class="example-title">태그 중첩 규칙 실습</div>
            <div class="example-body"><pre><code>&lt;p&gt;이 문장 안에서 &lt;strong&gt;특정 단어만 강조&lt;/strong&gt;하고 싶을 때 씁니다.&lt;/p&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-attributes",
        title: "HTML 속성의 이해",
        theoryHTML: `
          <h1>HTML 속성 (Attributes)이란?</h1>
          <p>속성은 태그 자체의 이름만으로는 부족한 추가적인 설정 정보를 제공할 때 씁니다.</p>

          <div class="example-card">
            <div class="example-title">href와 src 속성 활용</div>
            <div class="example-body"><pre><code>&lt;p&gt;이동 경로를 정의하는 하이퍼링크 태그:&lt;/p&gt;
&lt;a href="https://www.naver.com" target="_blank"&gt;네이버 새창으로 열기&lt;/a&gt;
&lt;br&gt;&lt;br&gt;
&lt;p&gt;이미지 파일을 불러오는 경로 태그:&lt;/p&gt;
&lt;img src="https://www.w3schools.com/html/img_chania.jpg" alt="예쁜 꽃" width="300"&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-styles",
        title: "HTML 인라인 스타일",
        theoryHTML: `
          <h1>HTML style 속성</h1>
          <p>style 속성을 사용하면 HTML 요소에 글자색, 크기, 배경색 등의 스타일을 직접 인라인으로 부여할 수 있습니다.</p>

          <div class="example-card">
            <div class="example-title">인라인 CSS 스타일 조작</div>
            <div class="example-body"><pre><code>&lt;h1 style="color: blue;"&gt;파란색 타이틀&lt;/h1&gt;
&lt;p style="color: red; font-size: 20px;"&gt;빨간색에 글씨 크기 20px입니다.&lt;/p&gt;
&lt;p style="background-color: powderblue;"&gt;배경색이 깔려있는 문단입니다.&lt;/p&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-formatting",
        title: "HTML 텍스트 포맷팅",
        theoryHTML: `
          <h1>텍스트 포맷팅 태그 종류</h1>
          <p><code>&lt;b&gt;</code>(굵게), <code>&lt;i&gt;</code>(기울임), <code>&lt;mark&gt;</code>(하이라이트 형광펜) 등의 태그가 있습니다.</p>

          <div class="example-card">
            <div class="example-title">글자 강조 포맷팅 연습</div>
            <div class="example-body"><pre><code>&lt;p&gt;이것은 일반 텍스트입니다.&lt;/p&gt;
&lt;p&gt;이것은 &lt;mark&gt;형광펜 하이라이트&lt;/mark&gt; 처리된 텍스트입니다.&lt;/p&gt;
&lt;p&gt;이것은 &lt;del&gt;삭제선(취소선)&lt;/del&gt; 처리된 단어입니다.&lt;/p&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-tables",
        title: "HTML 표(Table) 만들기",
        theoryHTML: `
          <h1>HTML 표 (Tables) 다루기</h1>
          <p>표 형태의 데이터 격자를 그릴 때는 table, tr, td 태그를 계층적으로 묶어 씁니다.</p>

          <div class="example-card">
            <div class="example-title">표 테이블 작성 실습</div>
            <div class="example-body"><pre><code>&lt;table border="1" style="width: 100%; border-collapse: collapse;"&gt;
  &lt;tr&gt;
    &lt;th&gt;회사명&lt;/th&gt;
    &lt;th&gt;대표번호&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;왕초보 개발자 아카데미&lt;/td&gt;
    &lt;td&gt;02-1234-5678&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 2. CSS ] ====================
  {
    courseId: "css",
    courseTitle: "CSS",
    chapters: [
      {
        id: "css-home",
        title: "CSS 홈",
        theoryHTML: `
          <h1>CSS (Cascading Style Sheets)란?</h1>
          <p>HTML이 웹 페이지의 뼈대와 정보 레이아웃만 만든다면, CSS는 그 위에 조명, 옷, 화장 등을 얹어 시각적인 결과물로 디자인하는 전용 시트 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">기본 CSS 연동 실습</div>
            <div class="example-body"><pre><code>&lt;style&gt;
  body {
    background-color: lightyellow;
  }
  h1 {
    color: purple;
    text-align: center;
  }
&lt;/style&gt;

&lt;h1&gt;CSS 홈 타이틀 예시&lt;/h1&gt;
&lt;p&gt;스타일 선언에 따라 전체 배경색과 제목의 위치가 바뀝니다.&lt;/p&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "css-selectors",
        title: "CSS 선택자의 비밀",
        theoryHTML: `
          <h1>CSS 선택자 (Selectors) 정복</h1>
          <p>태그 선택자, 클래스(.) 선택자, 아이디(#) 선택자의 차이를 명확히 파악합니다.</p>

          <div class="example-card">
            <div class="example-title">선택자 가중치 테스트</div>
            <div class="example-body"><pre><code>&lt;style&gt;
  p { color: black; }
  .red-cls { color: red; }
  #green-id { color: green; }
&lt;/style&gt;

&lt;p&gt;기본 문장&lt;/p&gt;
&lt;p class="red-cls"&gt;클래스 영향으로 빨간색이 됩니다.&lt;/p&gt;
&lt;p id="green-id" class="red-cls"&gt;아이디의 파워가 더 세므로 초록색이 됩니다.&lt;/p&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "css-howto",
        title: "CSS 삽입 방식 3가지",
        theoryHTML: `
          <h1>CSS 적용의 3대 테크닉</h1>
          <p>외부 스타일시트 파일 링크, 내부 style 태그 기술, 태그 내 직접 inline 작성이 있습니다.</p>

          <div class="example-card">
            <div class="example-title">내부(Internal) 스타일 시트 조작</div>
            <div class="example-body"><pre><code>&lt;style&gt;
  .custom-badge {
    background-color: #04AA6D;
    color: white;
    padding: 10px;
    border-radius: 4px;
    display: inline-block;
  }
&lt;/style&gt;

&lt;div class="custom-badge"&gt;W3Schools 배지 스타일&lt;/div&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "css-colors",
        title: "CSS 색상과 투명도",
        theoryHTML: `
          <h1>색상 지정 및 투명도 조절</h1>
          <p>rgb, hex 코드 및 rgba, hsla 속성을 이용해 자유로운 투명 색조를 표현합니다.</p>

          <div class="example-card">
            <div class="example-title">rgba 투명도 대비 실습</div>
            <div class="example-body"><pre><code>&lt;div style="background-color: rgba(255, 0, 0, 1.0); padding: 10px; margin: 5px;"&gt;투명도 100% 빨강&lt;/div&gt;
&lt;div style="background-color: rgba(255, 0, 0, 0.5); padding: 10px; margin: 5px;"&gt;투명도 50% 반투명 빨강&lt;/div&gt;
&lt;div style="background-color: rgba(255, 0, 0, 0.1); padding: 10px; margin: 5px;"&gt;투명도 10% 흐릿한 빨강&lt;/div&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "css-boxmodel",
        title: "CSS 박스 모델 완벽 이해",
        theoryHTML: `
          <h1>박스 모델 (Box Model)의 원리</h1>
          <div class="diagram-box">
┌───────────────────────────────────────────────┐
│ Margin (박스 외부의 여백 - 다른 상자와의 간격)│
│  ┌─────────────────────────────────────────┐  │
│  │ Border (박스의 테두리 선 두께)          │  │
│  │  ┌───────────────────────────────────┐  │  │
│  │  │ Padding (테두리 내부와 콘텐츠 사이 여백)│  │
│  │  │  ┌─────────────────────────────┐  │  │  │
│  │  │  │ Content (실제 텍스트, 이미지)│  │  │  │
│  │  │  └─────────────────────────────┘  │  │  │
│  │  └───────────────────────────────────┘  │  │
│  └─────────────────────────────────────────┘  │
└───────────────────────────────────────────────┘</div>

          <div class="example-card">
            <div class="example-title">마진과 패딩 실습</div>
            <div class="example-body"><pre><code>&lt;div style="border: 3px solid black; padding: 20px; margin: 30px;"&gt;
  여기는 안쪽 여백 20px, 바깥 테두리선 외부 마진 30px이 잡힌 큰 영역입니다.
&lt;/div&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 3. JavaScript ] ====================
  {
    courseId: "js",
    courseTitle: "JavaScript",
    chapters: [
      {
        id: "js-home",
        title: "JS 홈",
        theoryHTML: `
          <h1>JavaScript 기초 소개</h1>
          <p>HTML이 뼈대, CSS가 옷이라면 자바스크립트는 브라우저상에서 사용자의 행동에 실시간 반응하도록 움직임을 짜는 근육 역할입니다.</p>

          <div class="example-card">
            <div class="example-title">버튼 액션 처리 실습</div>
            <div class="example-body"><pre><code>&lt;button onclick="alert('반갑습니다! 코딩 공부 시작입니다.')"&gt;인사 나누기 버튼 클릭&lt;/button&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "js-whereto",
        title: "JS 스크립트의 위치",
        theoryHTML: `
          <h1>script 로딩의 최적 경로</h1>
          <p>브라우저의 렌더링 지연을 예방하기 위해 주로 body 태그 최하단에 배치합니다.</p>

          <div class="example-card">
            <div class="example-title">script 로드 연동 실습</div>
            <div class="example-body"><pre><code>&lt;p id="demo"&gt;바뀌기 전 기본 글자&lt;/p&gt;

&lt;script&gt;
  document.getElementById("demo").innerText = "스크립트 실행으로 글자가 강제 교체되었습니다!";
&lt;/script&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "js-variables",
        title: "JS 변수 let과 const",
        theoryHTML: `
          <h1>변수 let과 상수 const</h1>
          <p>값을 변경하며 가공할 때는 let을, 한 번 대입하고 고정할 때는 const를 씁니다.</p>

          <div class="example-card">
            <div class="example-title">let 연산 실습</div>
            <div class="example-body"><pre><code>&lt;p id="calc-res"&gt;&lt;/p&gt;

&lt;script&gt;
  let price = 5000;
  let vat = price * 0.1;
  const delivery = 2500;
  
  let total = price + vat + delivery;
  document.getElementById("calc-res").innerText = "최종 결제 금액: " + total + "원";
&lt;/script&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "js-dom",
        title: "JS DOM 제어 기법",
        theoryHTML: `
          <h1>DOM (Document Object Model) 제어</h1>
          <p>브라우저 내부의 태그 객체를 취득하여 스타일을 직접 변경하거나 클릭 이벤트를 부착시킵니다.</p>

          <div class="example-card">
            <div class="example-title">DOM 글씨 색상 실시간 변경</div>
            <div class="example-body"><pre><code>&lt;h1 id="target-title"&gt;여기를 변경해 보세요&lt;/h1&gt;
&lt;button onclick="document.getElementById('target-title').style.color='red'"&gt;빨간색으로&lt;/button&gt;
&lt;button onclick="document.getElementById('target-title').style.color='blue'"&gt;파란색으로&lt;/button&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 4. TypeScript ] ====================
  {
    courseId: "typescript",
    courseTitle: "TypeScript",
    chapters: [
      {
        id: "ts-home",
        title: "TypeScript 홈",
        theoryHTML: `
          <h1>TypeScript 소개</h1>
          <p>자바스크립트의 불안정한 런타임 버그를 극복하기 위해 변수나 객체에 명확한 타입을 강제하여 개발을 보좌하는 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">TS 기초 매개변수 실습</div>
            <div class="example-body"><pre><code>function addNumbers(a: number, b: number): number {
    return a + b;
}
console.log(addNumbers(10, 20));</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'index.ts')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "ts-types",
        title: "TS 타입 선언법",
        theoryHTML: `
          <h1>타입 선언</h1>
          <p>변수명 뒤에 <code>: type</code> 형식을 지정해 줍니다. (예: string, number, boolean 등)</p>

          <div class="example-card">
            <div class="example-title">자료형 변수 선언 실습</div>
            <div class="example-body"><pre><code>let score: number = 95;
let username: string = "홍길동";
let isPassed: boolean = true;

console.log(username + "의 점수는 " + score + "점입니다.");</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'index.ts')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 5. React ] ====================
  {
    courseId: "react",
    courseTitle: "React",
    chapters: [
      {
        id: "react-home",
        title: "React 홈",
        theoryHTML: `
          <h1>React 프론트엔드 라이브러리</h1>
          <p>컴포넌트 중심의 설계 기법과 고속 화면 렌더링용 가상 DOM(Virtual DOM)을 활용하는 대세 UI 라이브러리입니다.</p>

          <div class="example-card">
            <div class="example-title">기본 리액트 함수형 컴포넌트 실습</div>
            <div class="example-body"><pre><code>function Welcome() {
    return &lt;h1&gt;안녕하세요, 왕초보 리액터님!&lt;/h1&gt;;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'App.jsx')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "react-jsx",
        title: "React JSX 문법",
        theoryHTML: `
          <h1>JSX의 개념과 룰</h1>
          <p>자바스크립트 안에서 마치 HTML을 짜듯 태그를 직관적으로 결합해 그려냅니다.</p>

          <div class="example-card">
            <div class="example-title">JSX 표현식 실습</div>
            <div class="example-body"><pre><code>const name = '홍길동';
const element = &lt;h1&gt;Hello, {name}님!&lt;/h1&gt;;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'App.jsx')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 6. Vue.js ] ====================
  {
    courseId: "vuejs",
    courseTitle: "Vue.js",
    chapters: [
      {
        id: "vue-home",
        title: "Vue.js 홈",
        theoryHTML: `
          <h1>Vue.js 프론트엔드 프레임워크</h1>
          <p>HTML 마크업 규칙을 거의 그대로 계승하여 배우기 쉬운 대표적인 반응형 자바스크립트 웹 프레임워크입니다.</p>

          <div class="example-card">
            <div class="example-title">Vue 간단 바인딩 코드 실습</div>
            <div class="example-body"><pre><code>const App = {
  data() {
    return {
      message: '반갑습니다, Vue3!'
    }
  }
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'app.js')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 7. Angular ] ====================
  {
    courseId: "angular",
    courseTitle: "Angular",
    chapters: [
      {
        id: "angular-home",
        title: "Angular 홈",
        theoryHTML: `
          <h1>Angular 구글 프레임워크</h1>
          <p>의존성 주입(DI), 라우터, 상태관리를 하나로 모두 결합하여 일관성을 높인 구글의 대규모 프론트엔드 프레임워크입니다.</p>

          <div class="example-card">
            <div class="example-title">Angular 컴포넌트 선언 실습</div>
            <div class="example-body"><pre><code>@Component({
  selector: 'app-root',
  template: '&lt;h1&gt;{{title}}&lt;/h1&gt;'
})
export class AppComponent {
  title = 'Hello Angular!';
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'app.component.ts')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 8. Node.js ] ====================
  {
    courseId: "nodejs",
    courseTitle: "Node.js",
    chapters: [
      {
        id: "node-home",
        title: "Node.js 홈",
        theoryHTML: `
          <h1>Node.js 소개</h1>
          <p>V8 엔진을 기반으로, 브라우저가 아닌 로컬 컴퓨터 및 서버단에서 자바스크립트를 단독 실행해주는 런타임 환경입니다.</p>

          <div class="example-card">
            <div class="example-title">Node 콘솔 찍기 실습</div>
            <div class="example-body"><pre><code>console.log("로컬 서버 상에서 자바스크립트가 안전하게 작동합니다!");</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'server.js')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 9. Python ] ====================
  {
    courseId: "python",
    courseTitle: "Python",
    chapters: [
      {
        id: "py-home",
        title: "파이썬 홈",
        theoryHTML: `
          <h1>Python 프로그래밍 소개</h1>
          <p>영어와 가장 문법이 닮아 있어 코딩 왕초보자의 입문 1순위로 손꼽히는 간결한 만능 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">Python 텍스트 출력 실습</div>
            <div class="example-body"><pre><code>print("hello, world!")
print(10 + 20)</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'main.py')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "py-indent",
        title: "파이썬 들여쓰기 룰",
        theoryHTML: `
          <h1>들여쓰기(Indentation) 규칙</h1>
          <p>중괄호 대신 오직 들여쓰기 깊이로 소속 블록을 제어하기 때문에 들여쓰기 오차가 나면 구동이 멈춥니다.</p>

          <div class="example-card">
            <div class="example-title">들여쓰기 조건문 실습</div>
            <div class="example-body"><pre><code>if 5 > 2:
    print("5는 2보다 확실하게 큽니다!")</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'main.py')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 10. Django ] ====================
  {
    courseId: "django",
    courseTitle: "Django",
    chapters: [
      {
        id: "django-home",
        title: "Django 홈",
        theoryHTML: `
          <h1>Django 파이썬 웹 프레임워크</h1>
          <p>파이썬 언어로 웹 개발 시 필요한 어드민 대시보드, 유저 테이블 등을 패키지로 기본 내장한 풀스택 프레임워크입니다.</p>

          <div class="example-card">
            <div class="example-title">Django 간단 뷰 응답 실습</div>
            <div class="example-body"><pre><code>from django.http import HttpResponse

def index(request):
    return HttpResponse("안녕하세요, 장고 서버의 응답 메시지입니다.")</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'views.py')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 11. Flask ] ====================
  {
    courseId: "flask",
    courseTitle: "Flask",
    chapters: [
      {
        id: "flask-home",
        title: "Flask 홈",
        theoryHTML: `
          <h1>Flask 파이썬 마이크로 프레임워크</h1>
          <p>불필요한 무거운 기본 기능을 덜어내고, 오직 최소한의 API 기능만 자유롭게 조율하여 가동하는 경량 서버 도구입니다.</p>

          <div class="example-card">
            <div class="example-title">Flask hello app 실습</div>
            <div class="example-body"><pre><code>from flask import Flask
app = Flask(__name__)

@app.route("/")
def main():
    return "Hello Flask Server!"</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'app.py')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 12. FastAPI ] ====================
  {
    courseId: "fastapi",
    courseTitle: "FastAPI",
    chapters: [
      {
        id: "fastapi-home",
        title: "FastAPI 홈",
        theoryHTML: `
          <h1>FastAPI 모던 파이썬 API</h1>
          <p>타입 힌트를 활용해 초고속 비동기 연산 처리가 가능하도록 설계된 최신 API 웹 프레임워크입니다.</p>

          <div class="example-card">
            <div class="example-title">FastAPI 간단 라우트 실습</div>
            <div class="example-body"><pre><code>from fastapi import FastAPI
app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello FastAPI"}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'main.py')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 13. SQL ] ====================
  {
    courseId: "sql",
    courseTitle: "SQL",
    chapters: [
      {
        id: "sql-home",
        title: "SQL 홈",
        theoryHTML: `
          <h1>SQL과 데이터베이스</h1>
          <p>구조화된 테이블 데이터에서 원하는 행과 열을 지정 조건에 맞게 인출하기 위해 명령하는 질의어의 정석입니다.</p>

          <div class="example-card">
            <div class="example-title">SQL SELECT 테이블 조회 실습</div>
            <div class="example-body"><pre><code>SELECT CustomerName, Country 
FROM Customers;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'query.sql')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 14. MySQL ] ====================
  {
    courseId: "mysql",
    courseTitle: "MySQL",
    chapters: [
      {
        id: "mysql-home",
        title: "MySQL 홈",
        theoryHTML: `
          <h1>MySQL 소개</h1>
          <p>세계에서 가장 안정적으로 광범위하게 쓰이는 대표 오픈소스 관계형 데이터베이스(RDBMS)입니다.</p>

          <div class="example-card">
            <div class="example-title">MySQL 데이터베이스 생성 및 테이블 매핑</div>
            <div class="example-body"><pre><code>CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    price INT
);</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'init.sql')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 15. PostgreSQL ] ====================
  {
    courseId: "postgresql",
    courseTitle: "PostgreSQL",
    chapters: [
      {
        id: "postgres-home",
        title: "PostgreSQL 홈",
        theoryHTML: `
          <h1>PostgreSQL 고급 관계형 DB</h1>
          <p>표준 쿼리를 완벽 준수하며, 복잡한 인덱싱 연산과 비정형 조인 처리에 성능 보장이 강력한 ORDBMS입니다.</p>

          <div class="example-card">
            <div class="example-title">PostgreSQL 스키마 생성 예제</div>
            <div class="example-body"><pre><code>CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'postgres.sql')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 16. MongoDB ] ====================
  {
    courseId: "mongodb",
    courseTitle: "MongoDB",
    chapters: [
      {
        id: "mongodb-home",
        title: "MongoDB 홈",
        theoryHTML: `
          <h1>MongoDB NoSQL 데이터베이스</h1>
          <p>테이블 스키마 구조의 구속 없이 JSON 형태로 비정형 데이터를 초고속 저장하는 NoSQL의 대장입니다.</p>

          <div class="example-card">
            <div class="example-title">MongoDB Document 삽입 실습</div>
            <div class="example-body"><pre><code>db.users.insertOne({
    name: "홍길동",
    age: 30,
    skills: ["HTML", "CSS", "JS"]
});</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'insert.json')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 17. Redis ] ====================
  {
    courseId: "redis",
    courseTitle: "Redis",
    chapters: [
      {
        id: "redis-home",
        title: "Redis 홈",
        theoryHTML: `
          <h1>Redis 인메모리 데이터베이스</h1>
          <p>디스크 스왑 없이 RAM 주기억장치상에 Key-Value 쌍으로 임시 가동시켜 성능을 나노초로 보장해주는 캐싱 서버입니다.</p>

          <div class="example-card">
            <div class="example-title">Redis SET/GET 명령어 실습</div>
            <div class="example-body"><pre><code>SET user:100 "홍길동"
GET user:100</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'redis_cli.txt')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 18. C 언어 ] ====================
  {
    courseId: "c",
    courseTitle: "C 언어",
    chapters: [
      {
        id: "c-home",
        title: "C언어 홈",
        theoryHTML: `
          <h1>C 프로그래밍 기초</h1>
          <p>메모리를 인간이 바이트 단위로 손댈 수 있는, 하드웨어 제어 능력이 절정에 달한 유서 깊은 로우레벨 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">C Hello World 실습</div>
            <div class="example-body"><pre><code>#include &lt;stdio.h&gt;

int main() {
    printf("Hello World!\\n");
    return 0;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csrc', 'main.c')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "c-pointers",
        title: "C언어 포인터의 원리",
        theoryHTML: `
          <h1>메모리 주소 직접 참조</h1>
          <p>보물찾기 지도 주소처럼 RAM의 주소지 번지를 직접 변수에 대입하여 하드웨어를 제어해 봅니다.</p>

          <div class="example-card">
            <div class="example-title">C 포인터 연산 실습</div>
            <div class="example-body"><pre><code>#include &lt;stdio.h&gt;

int main() {
    int myAge = 43;
    int *ptr = &myAge;
    printf("그 주소의 실물 값: %d\\n", *ptr);
    return 0;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csrc', 'main.c')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 19. C++ ] ====================
  {
    courseId: "cpp",
    courseTitle: "C++",
    chapters: [
      {
        id: "cpp-home",
        title: "C++ 홈",
        theoryHTML: `
          <h1>C++ 입출력 기초</h1>
          <p>C언어의 빠른 제어력을 품은 동시에, 객체지향(OOP)을 덧댄 정밀 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">C++ std::cout 실습</div>
            <div class="example-body"><pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    cout &lt;&lt; "Hello C++!" &lt;&lt; endl;
    return 0;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-c++src', 'main.cpp')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 20. Java ] ====================
  {
    courseId: "java",
    courseTitle: "Java",
    chapters: [
      {
        id: "java-home",
        title: "Java 홈",
        theoryHTML: `
          <h1>Java JVM 실행 구조</h1>
          <p>가상 번역 VM이 실시간 통역해 주어, OS 호환 제약을 완벽 타파해 낸 대기업 주류 백엔드 빌드 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">Java 클래스 선언 및 출력 실습</div>
            <div class="example-body"><pre><code>public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java World!");
    }
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'Main.java')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 21. Spring Boot ] ====================
  {
    courseId: "springboot",
    courseTitle: "Spring Boot",
    chapters: [
      {
        id: "spring-home",
        title: "Spring Boot 홈",
        theoryHTML: `
          <h1>Spring Boot 자바 서버 프레임워크</h1>
          <p>자바 백엔드 아키텍처의 표준 프레임워크로, 복잡한 초기 연동 설정을 모두 자동화한 주류 도구입니다.</p>

          <div class="example-card">
            <div class="example-title">Spring Boot REST 컨트롤러 예시</div>
            <div class="example-body"><pre><code>@RestController
public class HelloController {
    @GetMapping("/")
    public String sayHello() {
        return "Hello Spring Boot!";
    }
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'HelloController.java')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 22. C# ] ====================
  {
    courseId: "csharp",
    courseTitle: "C#",
    chapters: [
      {
        id: "csharp-home",
        title: "C# 홈",
        theoryHTML: `
          <h1>C# 객체지향 윈도우 및 게임 언어</h1>
          <p>마이크로소프트의 주력 모던 컴파일 언어로, 유니티(Unity) 3D 엔진의 기둥으로 압도적인 지지를 받습니다.</p>

          <div class="example-card">
            <div class="example-title">C# Console WriteLine 실습</div>
            <div class="example-body"><pre><code>using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello C# Console!");
    }
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csharp', 'Program.cs')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 23. ASP.NET Core ] ====================
  {
    courseId: "aspnet",
    courseTitle: "ASP.NET Core",
    chapters: [
      {
        id: "asp-home",
        title: "ASP.NET Core 홈",
        theoryHTML: `
          <h1>ASP.NET Core 고성능 백엔드</h1>
          <p>C# 기반의 차세대 경량 고성능 크로스 플랫폼 오픈소스 백엔드 아키텍처 프레임워크입니다.</p>

          <div class="example-card">
            <div class="example-title">ASP.NET 기본 맵 경로 설정</div>
            <div class="example-body"><pre><code>var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Hello World!");
app.Run();</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csharp', 'Program.cs')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 24. Go ] ====================
  {
    courseId: "go",
    courseTitle: "Go",
    chapters: [
      {
        id: "go-home",
        title: "Go 언어 홈",
        theoryHTML: `
          <h1>Go (Golang) 구글 백엔드 언어</h1>
          <p>구글이 클라우드 인프라와 강력한 서버 처리 처리를 목표로 설계한 빠르고 정갈한 컴파일 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">Go fmt Println 실습</div>
            <div class="example-body"><pre><code>package main
import "fmt"

func main() {
    fmt.Println("Hello Golang!")
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-go', 'main.go')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 25. Rust ] ====================
  {
    courseId: "rust",
    courseTitle: "Rust",
    chapters: [
      {
        id: "rust-home",
        title: "Rust 홈",
        theoryHTML: `
          <h1>Rust 시스템 프로그래밍 혁신</h1>
          <p>안전성과 속도를 극대화하여 메모리 관리 실패에 따른 충돌을 원천 예방하는 차세대 OS 하드웨어 개발 언어입니다.</p>

          <div class="example-card">
            <div class="example-title">Rust 매크로 출력 실습</div>
            <div class="example-body"><pre><code>fn main() {
    println!("Hello, Rust safety world!");
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'rust', 'main.rs')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 26. Kotlin ] ====================
  {
    courseId: "kotlin",
    courseTitle: "Kotlin",
    chapters: [
      {
        id: "kotlin-home",
        title: "Kotlin 홈",
        theoryHTML: `
          <h1>Kotlin 안드로이드 앱 공식 언어</h1>
          <p>안드로이드 모바일 공식 개발 언어이며, 가볍고 보일러플레이트 코드가 없는 안전한 현대식 자바 버전입니다.</p>

          <div class="example-card">
            <div class="example-title">Kotlin Fun Main 실습</div>
            <div class="example-body"><pre><code>fun main() {
    println("Hello Kotlin!")
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'main.kt')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 27. Swift ] ====================
  {
    courseId: "swift",
    courseTitle: "Swift",
    chapters: [
      {
        id: "swift-home",
        title: "Swift 홈",
        theoryHTML: `
          <h1>Swift iOS 앱 공식 언어</h1>
          <p>애플 전 생태계(Mac, iPhone) 네이티브 모듈 앱을 개발할 때 성능을 보장해주는 문법입니다.</p>

          <div class="example-card">
            <div class="example-title">Swift 기초 출력 실습</div>
            <div class="example-body"><pre><code>import Foundation
print("Hello Swift!")</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'main.swift')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 28. PHP ] ====================
  {
    courseId: "php",
    courseTitle: "PHP",
    chapters: [
      {
        id: "php-home",
        title: "PHP 홈",
        theoryHTML: `
          <h1>PHP 하이퍼텍스트 프리프로세서</h1>
          <p>HTML에 바로 서버 로직을 끼울 수 있어 전 세계 수많은 웹 서비스와 워드프레스 스킨의 뼈대를 이룹니다.</p>

          <div class="example-card">
            <div class="example-title">PHP Echo 출력 실습</div>
            <div class="example-body"><pre><code>&lt;?php
echo "Hello PHP Server!";
?&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.php')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 29. Ruby ] ====================
  {
    courseId: "ruby",
    courseTitle: "Ruby",
    chapters: [
      {
        id: "ruby-home",
        title: "Ruby 홈",
        theoryHTML: `
          <h1>Ruby와 Rails 스타트업 언어</h1>
          <p>인간다운 행복 코딩을 기치로 걸고 아주 우아하게 영어 문장처럼 코딩하는 객체지향 스크립트입니다.</p>

          <div class="example-card">
            <div class="example-title">Ruby Puts 실습</div>
            <div class="example-body"><pre><code>puts "Hello Ruby!"</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'ruby', 'main.rb')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 30. Linux ] ====================
  {
    courseId: "linux",
    courseTitle: "Linux",
    chapters: [
      {
        id: "linux-home",
        title: "Linux CLI 홈",
        theoryHTML: `
          <h1>Linux 터미널 명령어</h1>
          <p>개발 서버 및 클라우드의 심장 역할을 하는 마우스 없는 리눅스 터미널 다루기 기법입니다.</p>

          <div class="example-card">
            <div class="example-title">리눅스 쉘 명령어 실습 예제</div>
            <div class="example-body"><pre><code>pwd
ls -la
cd ..</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'bash.sh')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 31. Git ] ====================
  {
    courseId: "git",
    courseTitle: "Git",
    chapters: [
      {
        id: "git-home",
        title: "Git 분산 협업",
        theoryHTML: `
          <h1>Git 버전 관리 시스템</h1>
          <p>과거 코드 히스토리 타임머신을 탑재하여 언제든 세이브포인트로 복원할 수 있는 도구입니다.</p>

          <div class="example-card">
            <div class="example-title">Git 초기화 및 커밋 실습 예시</div>
            <div class="example-body"><pre><code>git init
git add .
git commit -m "첫 번째 커밋 발행"</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'git.sh')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 32. Docker ] ====================
  {
    courseId: "docker",
    courseTitle: "Docker",
    chapters: [
      {
        id: "docker-home",
        title: "Docker 홈",
        theoryHTML: `
          <h1>Docker 배포 환경 표준화</h1>
          <p>환경 설정의 일관성을 위해 OS, 환경설정, 소스를 하나의 규격 상자 컨테이너로 패킹합니다.</p>

          <div class="example-card">
            <div class="example-title">Docker 실행 명령어 실습 예시</div>
            <div class="example-body"><pre><code>docker run -d -p 80:80 nginx</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'docker_run.sh')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 33. Kubernetes ] ====================
  {
    courseId: "kubernetes",
    courseTitle: "Kubernetes",
    chapters: [
      {
        id: "k8s-home",
        title: "Kubernetes 홈",
        theoryHTML: `
          <h1>Kubernetes (k8s) 오케스트레이션</h1>
          <p>수백 개의 컨테이너들의 배치, 로드 밸런싱, 자가 치유를 기계가 알아서 조율하게 만드는 인프라 통제 장치입니다.</p>

          <div class="example-card">
            <div class="example-title">K8s Pod 조회 명령어 예제</div>
            <div class="example-body"><pre><code>kubectl get pods -n kube-system</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'k8s.sh')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 34. AWS ] ====================
  {
    courseId: "aws",
    courseTitle: "AWS",
    chapters: [
      {
        id: "aws-home",
        title: "AWS 클라우드 홈",
        theoryHTML: `
          <h1>AWS 아마존 웹 서비스</h1>
          <p>아마존이 제공하는 1위 클라우드로, 물리 장치 없이 클릭 몇 번으로 즉시 인프라를 대여해 씁니다.</p>

          <div class="example-card">
            <div class="example-title">AWS EC2 인프라 정보 확인 예제</div>
            <div class="example-body"><pre><code>aws ec2 describe-instances --region ap-northeast-2</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'aws_cli.sh')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 35. CI/CD ] ====================
  {
    courseId: "cicd",
    courseTitle: "CI/CD",
    chapters: [
      {
        id: "cicd-home",
        title: "CI/CD 자동 배포",
        theoryHTML: `
          <h1>지속적 통합 및 배포 자동화</h1>
          <p>개발 조직의 협업 소스를 감지하여 자동으로 무결성 빌드 테스트 후 서버에 자동 릴리즈하는 배포 파이프라인입니다.</p>

          <div class="example-card">
            <div class="example-title">간단한 빌드 및 배포 자동화 흐름</div>
            <div class="example-body"><pre><code>npm run test
npm run build
docker build -t app:latest .</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'cicd.sh')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 36. 알고리즘 ] ====================
  {
    courseId: "algorithms",
    courseTitle: "알고리즘",
    chapters: [
      {
        id: "algo-home",
        title: "알고리즘 기초",
        theoryHTML: `
          <h1>자료구조와 알고리즘 개요</h1>
          <p>가장 빠른 연산 속도와 효율적인 메모리 공간 분배를 추구하는 논리적 컴퓨터 공학 기법입니다.</p>

          <div class="example-card">
            <div class="example-title">기본 정렬(Sort) 알고리즘 실습 예시</div>
            <div class="example-body"><pre><code>let numbers = [5, 2, 9, 1, 6];
numbers.sort((a, b) => a - b);
console.log(numbers);</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'sort.js')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 37. 네트워크 기초 ] ====================
  {
    courseId: "network",
    courseTitle: "네트워크",
    chapters: [
      {
        id: "net-home",
        title: "네트워크 통신 홈",
        theoryHTML: `
          <h1>컴퓨터 네트워크와 웹 통신 원리</h1>
          <p>클라이언트와 서버가 서로 패킷 단위의 물리 데이터를 주고받는 표준 통신 규칙입니다.</p>

          <div class="example-card">
            <div class="example-title">HTTP 헤더 요청 형식 예시</div>
            <div class="example-body"><pre><code>GET /index.html HTTP/1.1
Host: www.wangchobo.com
Accept-Language: ko-KR</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'request.txt')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 38. AI 기초 ] ====================
  {
    courseId: "ai-basic",
    courseTitle: "AI 기초",
    chapters: [
      {
        id: "ai-home",
        title: "AI 및 머신러닝 기초",
        theoryHTML: `
          <h1>인공지능과 머신러닝 원리</h1>
          <p>수식 매개변수 가중치 최적화를 통해 컴퓨터가 정답을 스스로 도출하는 지도/비지도 학습의 원리입니다.</p>

          <div class="example-card">
            <div class="example-title">지도학습 회귀 모델 실습 예시</div>
            <div class="example-body"><pre><code># Y = 2X + 1 선형 회귀 매핑 실습
X = [1, 2, 3]
Y = [3, 5, 7]</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'regression.py')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 39. LLM 교육 ] ====================
  {
    courseId: "llm",
    courseTitle: "LLM 교육",
    chapters: [
      {
        id: "llm-home",
        title: "LLM 거대 언어 모델",
        theoryHTML: `
          <h1>LLM 작동 원리</h1>
          <p>인터넷의 모든 문장 구조를 학습해, 다음에 올 단어 확률을 정교하게 연속 예측해내는 생성형 AI입니다.</p>

          <div class="example-card">
            <div class="example-title">LLM 프롬프트 호출 실습 예시</div>
            <div class="example-body"><pre><code>response = model.generate_content("코딩이란 무엇인가요?")
print(response.text)</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'gemini.py')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  },

  // ==================== [ 40. RAG 교육 ] ====================
  {
    courseId: "rag",
    courseTitle: "RAG 교육",
    chapters: [
      {
        id: "rag-home",
        title: "RAG 검색 증강 생성",
        theoryHTML: `
          <h1>RAG 개념</h1>
          <p>학습되지 않은 최근 정보나 사내 기밀 문서를 벡터 데이터에서 실시간 검색해 LLM과 결합해내는 기술입니다.</p>

          <div class="example-card">
            <div class="example-title">RAG 벡터 유사도 서치 실습 예시</div>
            <div class="example-body"><pre><code>query_vector = embed("코딩 공부 방법")
results = vector_db.similarity_search(query_vector, k=3)</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'rag_search.py')">직접 해보기 »</button>
          </div>
        `
      }
    ]
  }
];

// --- 2. Global State ---
let activeCourseIdx = 0;
let activeChapterIdx = 0;
let userProgress = {}; // { courseId_chapterId: true }

let overlayEditor = null; // CodeMirror instance for Try it Yourself Overlay
let activeLangMode = "htmlmixed";

// --- 2.1 Course Groups for Mega Menu ---
const COURSE_GROUPS = [
  {
    name: "Front-End (화면 개발)",
    icon: "fa-solid fa-laptop-code",
    courses: ["html", "css", "js", "typescript", "react", "vuejs", "angular"]
  },
  {
    name: "Back-End Lang (서버 언어)",
    icon: "fa-solid fa-gears",
    courses: ["nodejs", "python", "go", "rust", "java", "csharp", "c", "cpp", "php", "ruby"]
  },
  {
    name: "Frameworks (웹 프레임워크)",
    icon: "fa-solid fa-cubes",
    courses: ["django", "flask", "fastapi", "springboot", "aspnet"]
  },
  {
    name: "Databases (데이터베이스)",
    icon: "fa-solid fa-database",
    courses: ["sql", "mysql", "postgresql", "mongodb", "redis"]
  },
  {
    name: "Mobile App (앱 개발)",
    icon: "fa-solid fa-mobile-screen-button",
    courses: ["kotlin", "swift"]
  },
  {
    name: "Infra & DevOps (배포/서버)",
    icon: "fa-solid fa-cloud-arrow-up",
    courses: ["linux", "git", "docker", "kubernetes", "aws", "cicd"]
  },
  {
    name: "CS & AI (컴퓨터공학/인공지능)",
    icon: "fa-solid fa-brain",
    courses: ["algorithms", "network", "ai-basic", "llm", "rag"]
  }
];

// --- 3. DOM Cache ---
const elSubnavCurrentSubject = document.getElementById("subnav-current-subject");
const elTocNav = document.getElementById("toc-nav");
const elBreadcrumb = document.getElementById("breadcrumb");
const elLessonContent = document.getElementById("lesson-content");

const btnPrevChapter = document.getElementById("btn-prev-chapter");
const btnNextChapter = document.getElementById("btn-next-chapter");

// Overlay DOMs
const elEditorOverlay = document.getElementById("editor-overlay");
const elOverlayFilename = document.getElementById("overlay-filename");
const btnRunCode = document.getElementById("btn-run-code");
const btnCloseOverlay = document.getElementById("btn-close-overlay");
const elOverlayIframe = document.getElementById("overlay-iframe");
const elOverlayConsole = document.getElementById("overlay-console");

// Mega Menu DOMs
const elMegaMenuTrigger = document.getElementById("mega-menu-trigger");
const elMegaMenuOverlay = document.getElementById("mega-menu-overlay");
const elMegaMenuCloseBtn = document.getElementById("mega-menu-close-btn");
const elMegaMenuGrid = document.getElementById("mega-menu-grid");

// --- 4. Initialization ---
// --- 2.2 Game Tour Steps ---
const TOUR_STEPS = [
  {
    elementId: "mega-menu-trigger",
    title: "🎯 1단계: 학습 과목 선택",
    desc: "여기를 누르면 40개 모든 프로그래밍 언어와 핵심 전산 지식 카테고리가 한눈에 펼쳐집니다! 원하는 기술명을 입력하여 초고속 실시간 검색도 가능합니다."
  },
  {
    elementId: "toc-nav",
    title: "📖 2단계: 단원 목차 영역",
    desc: "선택한 과목의 소단원 목차가 여기에 나열됩니다. 순서대로 눌러가며 한 단원씩 집중 학습을 전개해 보세요."
  },
  {
    elementId: "lesson-content",
    title: "💻 3단계: 직접 실시간 코딩 연습",
    desc: "이론 설명 카드 속 [직접 해보기 »] 단추를 누르면 강력한 자유 코딩 편집기가 열려, 실시간으로 실행 출력을 가상 콘솔창에 찍어보며 연습할 수 있습니다!"
  }
];

let currentTourStep = 0;

document.addEventListener("DOMContentLoaded", () => {
  loadProgress();
  initOverlayEditor();
  renderMegaMenu();
  switchCourse(0);

  // Nav Actions
  btnPrevChapter.addEventListener("click", navigatePrev);
  btnNextChapter.addEventListener("click", navigateNext);
  btnRunCode.addEventListener("click", executeOverlayCode);
  btnCloseOverlay.addEventListener("click", closeTryOverlay);

  // Mega Menu Actions
  elMegaMenuTrigger.addEventListener("click", openMegaMenu);
  elMegaMenuCloseBtn.addEventListener("click", closeMegaMenu);
  
  // Close menu on clicking backdrop
  elMegaMenuOverlay.addEventListener("click", (e) => {
    if (e.target === elMegaMenuOverlay) closeMegaMenu();
  });

  // Mega Menu Search Filter Action
  const searchInput = document.getElementById("mega-menu-search");
  if (searchInput) {
    searchInput.addEventListener("input", filterMegaMenu);
  }

  // Game Tour Actions
  const btnStartTour = document.getElementById("tour-start-btn");
  if (btnStartTour) btnStartTour.addEventListener("click", startTour);
  
  document.getElementById("tour-skip-btn").addEventListener("click", endTour);
  document.getElementById("tour-next-btn").addEventListener("click", nextTourStep);
  document.getElementById("tour-prev-btn").addEventListener("click", prevTourStep);

  // Auto start tour for first-time visitors
  setTimeout(() => {
    if (!localStorage.getItem("beginner_developer_tour_seen")) {
      startTour();
    }
  }, 1000);

  // Handle window resize to realign target positions
  window.addEventListener("resize", () => {
    const tourOverlay = document.getElementById("tour-overlay");
    if (tourOverlay && tourOverlay.classList.contains("active")) {
      showTourStep(currentTourStep);
    }
  });
});

let liveTimeout = null;

function initOverlayEditor() {
  overlayEditor = CodeMirror.fromTextArea(document.getElementById("overlay-textarea"), {
    lineNumbers: true,
    theme: "material-ocean",
    lineWrapping: true,
    tabSize: 4
  });

  // 에디터 텍스트 수정 시 300ms 디바운스 대기 후 자동으로 실행 결과 렌더링 (실시간 반영)
  overlayEditor.on("change", () => {
    if (liveTimeout) clearTimeout(liveTimeout);
    liveTimeout = setTimeout(() => {
      executeOverlayCode();
    }, 300);
  });
}

// --- 4.1 Interactive Tour Logic ---
function startTour() {
  currentTourStep = 0;
  document.getElementById("tour-overlay").classList.add("active");
  showTourStep(0);
}

function showTourStep(index) {
  const step = TOUR_STEPS[index];
  const targetElement = document.getElementById(step.elementId);
  const bubble = document.getElementById("tour-bubble");
  const mask = document.getElementById("tour-highlight-mask");
  
  document.getElementById("tour-step-badge").textContent = `${index + 1} / ${TOUR_STEPS.length}`;
  document.getElementById("tour-title").innerHTML = step.title;
  document.getElementById("tour-desc").textContent = step.desc;

  // Toggle prev/next button labels
  document.getElementById("tour-prev-btn").disabled = index === 0;
  if (index === TOUR_STEPS.length - 1) {
    document.getElementById("tour-next-btn").textContent = "완료 🎓";
  } else {
    document.getElementById("tour-next-btn").textContent = "다음";
  }

  if (targetElement) {
    const rect = targetElement.getBoundingClientRect();
    
    // Position mask highlight
    mask.style.top = `${rect.top - 4}px`;
    mask.style.left = `${rect.left - 4}px`;
    mask.style.width = `${rect.width + 8}px`;
    mask.style.height = `${rect.height + 8}px`;

    // Position bubble relative to target
    let bubbleTop = rect.bottom + 15;
    let bubbleLeft = rect.left + (rect.width / 2) - 160; // center tooltip

    // Prevent screen overflow
    if (bubbleLeft < 10) bubbleLeft = 10;
    if (bubbleLeft + 330 > window.innerWidth) bubbleLeft = window.innerWidth - 340;
    if (bubbleTop + 200 > window.innerHeight) {
      bubbleTop = rect.top - 180; // place above if overflow bottom
    }

    bubble.style.top = `${bubbleTop}px`;
    bubble.style.left = `${bubbleLeft}px`;
  } else {
    // Default fallback position
    bubble.style.top = "50%";
    bubble.style.left = "50%";
    bubble.style.transform = "translate(-50%, -50%)";
    mask.style.width = "0";
    mask.style.height = "0";
  }
}

function nextTourStep() {
  if (currentTourStep < TOUR_STEPS.length - 1) {
    currentTourStep++;
    showTourStep(currentTourStep);
  } else {
    endTour();
  }
}

function prevTourStep() {
  if (currentTourStep > 0) {
    currentTourStep--;
    showTourStep(currentTourStep);
  }
}

function endTour() {
  document.getElementById("tour-overlay").classList.remove("active");
  localStorage.setItem("beginner_developer_tour_seen", "true");
}

// --- 5. Mega Menu Rendering & Course Navigation ---
function openMegaMenu() {
  elMegaMenuOverlay.classList.add("open");
  // auto-focus search when opened
  setTimeout(() => {
    const searchInput = document.getElementById("mega-menu-search");
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
      filterMegaMenu();
    }
  }, 150);
}

function closeMegaMenu() {
  elMegaMenuOverlay.classList.remove("open");
}

function filterMegaMenu() {
  const query = document.getElementById("mega-menu-search").value.toLowerCase().trim();
  const groups = document.querySelectorAll(".menu-group");
  
  groups.forEach(group => {
    const links = group.querySelectorAll(".menu-item-link");
    let visibleCount = 0;
    
    links.forEach(link => {
      const subjectText = link.textContent.toLowerCase();
      if (subjectText.includes(query)) {
        link.style.display = "block";
        visibleCount++;
      } else {
        link.style.display = "none";
      }
    });
    
    // If no matching courses in group, hide the entire group panel
    if (visibleCount > 0) {
      group.style.display = "block";
    } else {
      group.style.display = "none";
    }
  });
}

function renderMegaMenu() {
  let html = "";
  
  COURSE_GROUPS.forEach(group => {
    html += `
      <div class="menu-group">
        <div class="menu-group-title">
          <i class="${group.icon}"></i> ${group.name}
        </div>
        <div class="menu-group-links">
    `;
    
    group.courses.forEach(cId => {
      // Find course index from TEXTBOOK
      const originalIdx = TEXTBOOK.findIndex(c => c.courseId === cId);
      if (originalIdx !== -1) {
        const course = TEXTBOOK[originalIdx];
        html += `
          <a class="menu-item-link" id="menu-item-${originalIdx}" onclick="switchCourse(${originalIdx})">
            ${course.courseTitle}
          </a>
        `;
      }
    });
    
    html += `
        </div>
      </div>
    `;
  });
  
  elMegaMenuGrid.innerHTML = html;
}

window.switchCourse = function(cIdx) {
  activeCourseIdx = cIdx;
  
  // Update Active Link in Mega Menu
  document.querySelectorAll(".menu-item-link").forEach(link => link.classList.remove("active"));
  const activeLink = document.getElementById(`menu-item-${cIdx}`);
  if (activeLink) activeLink.classList.add("active");

  const course = TEXTBOOK[cIdx];
  elSubnavCurrentSubject.textContent = `${course.courseTitle.toUpperCase()} 튜토리얼`;

  renderSidebarTOC();
  loadChapter(cIdx, 0);
  closeMegaMenu(); // Auto close after switching
};

function renderSidebarTOC() {
  const course = TEXTBOOK[activeCourseIdx];
  let html = `<ul class="toc-list">`;
  course.chapters.forEach((chap, hIdx) => {
    const isCompleted = userProgress[`${course.courseId}_${chap.id}`] ? "completed" : "";
    html += `<li class="toc-item ${isCompleted}" id="toc-item-${hIdx}" onclick="switchChapter(${hIdx})">
               ${chap.title}
             </li>`;
  });
  html += `</ul>`;
  elTocNav.innerHTML = html;
}

window.switchChapter = function(hIdx) {
  loadChapter(activeCourseIdx, hIdx);
};

function loadChapter(cIdx, hIdx) {
  activeCourseIdx = cIdx;
  activeChapterIdx = hIdx;

  const course = TEXTBOOK[cIdx];
  const chapter = course.chapters[hIdx];

  // Sidebar item styling
  document.querySelectorAll(".toc-item").forEach(item => item.classList.remove("active"));
  const activeSidebarItem = document.getElementById(`toc-item-${hIdx}`);
  if (activeSidebarItem) activeSidebarItem.classList.add("active");

  // Build subject guide box if it is the 0th (intro) chapter
  let theoryHTML = chapter.theoryHTML;
  if (hIdx === 0) {
    const cId = course.courseId;
    let targetDesc = "이 과목은 콘솔 출력을 기반으로 학습 및 연습을 전개하는 실습 중심의 교육 코스입니다.";
    let tips = [
      "각 단원 하단 본문 속 <strong>[직접 해보기 »]</strong> 버튼을 누르면 자유 코드 에디터 및 가상 런타임 결과창이 실행됩니다.",
      "에디터 내 소스코드 출력 함수(예: <code>printf</code>, <code>print</code>, <code>console.log</code> 등)의 문구를 임의로 변경하여 콘솔 결과를 커스텀해 보세요."
    ];

    if (["html", "css", "js", "typescript", "react", "vuejs", "angular"].includes(cId)) {
      targetDesc = "이 과목은 화면 레이아웃과 브라우저 제어 동작을 학습하는 프론트엔드 시각 실습 코스입니다.";
      tips = [
        "본문 아래의 <strong>[직접 해보기 »]</strong> 버튼을 클릭하면 코드 편집 창과 브라우저 결과창이 함께 켜집니다.",
        "에디터 내 코드를 임의로 변경하면 300ms 만에 실시간으로 우측 흰색 결과창에 실제 브라우저가 화면을 라이브로 렌더링합니다."
      ];
    } else if (["sql", "mysql", "postgresql", "mongodb", "redis"].includes(cId)) {
      targetDesc = "이 과목은 데이터 추출 질의문(Query) 및 자료 구조 조작을 학습하는 데이터베이스 엔지니어링 실습 코스입니다.";
      tips = [
        "본문 아래 <strong>[직접 해보기 »]</strong> 버튼을 통해 메모리 데이터베이스 기반 가상 쿼리 테스트 에디터를 실행합니다.",
        "기본 쿼리문(예: <code>SELECT * FROM Customers</code>)을 자유롭게 조작하여 우측 테이블이 즉각적으로 갱신되는지 실습해 봅니다."
      ];
    } else if (["ai-basic", "llm", "rag"].includes(cId)) {
      targetDesc = "이 과목은 최신 생성형 AI 모델과 임베딩 기법, 벡터 데이터 검색을 학습하는 머신러닝/인공지능 실습 코스입니다.";
      tips = [
        "각 챕터의 <strong>[직접 해보기 »]</strong>를 눌러 인공지능 프롬프트 지시 및 유사도 조작 예제를 실행합니다.",
        "프롬프트 텍스트를 고치거나 모델 실행 함수를 조작하면, 가상 인공지능 엔진이 분석된 결과를 우측 로그창에 리턴해 줍니다."
      ];
    }

    const guideBox = `
      <div class="subject-guide-card">
        <h4><i class="fa-solid fa-graduation-cap"></i> ${course.courseTitle} 학습 가이드라인</h4>
        <p>${targetDesc}</p>
        <ul>
          ${tips.map(tip => `<li>${tip}</li>`).join("")}
        </ul>
      </div>
    `;
    theoryHTML = guideBox + theoryHTML;
  }

  // Content Loader
  elBreadcrumb.innerHTML = `${course.courseTitle} 튜토리얼 &gt; <strong>${chapter.title}</strong>`;
  elLessonContent.innerHTML = theoryHTML;

  // Track progress
  userProgress[`${course.courseId}_${chapter.id}`] = true;
  saveProgress();
  
  silentRenderCheckmarks();
  updateProgressUI();
  adjustNavButtons();

  document.querySelector(".textbook-main").scrollTop = 0;
}

function adjustNavButtons() {
  const isFirstChapter = activeCourseIdx === 0 && activeChapterIdx === 0;
  
  let isLastChapter = false;
  const lastCourseIdx = TEXTBOOK.length - 1;
  const lastChapterIdx = TEXTBOOK[lastCourseIdx].chapters.length - 1;
  if (activeCourseIdx === lastCourseIdx && activeChapterIdx === lastChapterIdx) {
    isLastChapter = true;
  }

  btnPrevChapter.disabled = isFirstChapter;
  
  if (isLastChapter) {
    btnNextChapter.innerHTML = `학습 수료! 🎓`;
    btnNextChapter.disabled = true;
  } else {
    btnNextChapter.innerHTML = `다음 단원 ❯`;
    btnNextChapter.disabled = false;
  }
}

function navigatePrev() {
  if (activeChapterIdx > 0) {
    loadChapter(activeCourseIdx, activeChapterIdx - 1);
  } else if (activeCourseIdx > 0) {
    const prevCourseIdx = activeCourseIdx - 1;
    const prevCourseLastChapterIdx = TEXTBOOK[prevCourseIdx].chapters.length - 1;
    loadChapter(prevCourseIdx, prevCourseLastChapterIdx);
    
    // Update active state in Mega Menu
    document.querySelectorAll(".menu-item-link").forEach(link => link.classList.remove("active"));
    const activeLink = document.getElementById(`menu-item-${prevCourseIdx}`);
    if (activeLink) activeLink.classList.add("active");
    elSubnavCurrentSubject.textContent = `${TEXTBOOK[prevCourseIdx].courseTitle.toUpperCase()} 튜토리얼`;
    renderSidebarTOC();
    document.getElementById(`toc-item-${prevCourseLastChapterIdx}`).classList.add("active");
  }
}

// Global window bound tryExample trigger
window.tryExample = function(btnElement, mode, filename) {
  const card = btnElement.closest(".example-card");
  const codeText = card.querySelector(".example-body code").innerText;

  activeLangMode = mode;
  elOverlayFilename.textContent = filename;

  // Open Try overlay
  elEditorOverlay.classList.add("open");
  
  // Set Code
  overlayEditor.setValue(codeText);
  overlayEditor.setOption("mode", mode);

  // View toggles
  if (mode === "htmlmixed") {
    elOverlayIframe.style.display = "block";
    elOverlayConsole.style.display = "none";
  } else {
    elOverlayIframe.style.display = "none";
    elOverlayConsole.style.display = "block";
  }

  setTimeout(() => {
    overlayEditor.refresh();
    overlayEditor.focus();
    executeOverlayCode();
  }, 100);
};

function navigateNext() {
  const course = TEXTBOOK[activeCourseIdx];
  if (activeChapterIdx < course.chapters.length - 1) {
    loadChapter(activeCourseIdx, activeChapterIdx + 1);
  } else if (activeCourseIdx < TEXTBOOK.length - 1) {
    const nextCourseIdx = activeCourseIdx + 1;
    loadChapter(nextCourseIdx, 0);

    // Update active state in Mega Menu
    document.querySelectorAll(".menu-item-link").forEach(link => link.classList.remove("active"));
    const activeLink = document.getElementById(`menu-item-${nextCourseIdx}`);
    if (activeLink) activeLink.classList.add("active");
    elSubnavCurrentSubject.textContent = `${TEXTBOOK[nextCourseIdx].courseTitle.toUpperCase()} 튜토리얼`;
    renderSidebarTOC();
    document.getElementById(`toc-item-0`).classList.add("active");
  }
}

function closeTryOverlay() {
  elEditorOverlay.classList.remove("open");
}

function executeOverlayCode() {
  const code = overlayEditor.getValue();

  if (activeLangMode === "htmlmixed") {
    const blobContent = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body { font-family: sans-serif; padding: 20px; }</style></head><body>${code}</body></html>`;
    elOverlayIframe.src = URL.createObjectURL(new Blob([blobContent], { type: "text/html" }));
  } else {
    elOverlayConsole.innerHTML = "<span style='color: #818cf8;'>코드를 실행하는 중...</span>";
    
    setTimeout(() => {
      let outputs = [];
      const lowerCode = code.replace(/\s+/g, "");

      if (activeLangMode === "python") {
        if (lowerCode.includes('print("hello,world!")') || lowerCode.includes("print('hello,world!')")) {
          outputs.push("Hello, World!");
        }
        if (lowerCode.includes("print(10+20)")) {
          outputs.push("30");
        }
        if (lowerCode.includes("if5>2:") && (lowerCode.includes('print("fiveisgreaterthantwo!")') || lowerCode.includes("print('fiveisgreaterthantwo!')") || lowerCode.includes('print("5는2보다큽니다!")') || lowerCode.includes("print('5는2보다큽니다!')"))) {
          outputs.push("Five is greater than two!");
        }
        if (lowerCode.includes("x=5") && lowerCode.includes("y=\"john\"") && lowerCode.includes("print(x)") && lowerCode.includes("print(y)")) {
          outputs.push("5");
          outputs.push("John");
        }
        if (lowerCode.includes("x=[1,2,3]") || lowerCode.includes("y=[3,5,7]")) {
          outputs.push("선형 회귀 모델 셋업 완료 (X=[1, 2, 3])");
        }
        if (lowerCode.includes("generate_content")) {
          outputs.push("› 생성형 AI 응답: 코딩은 컴퓨터에게 명령을 내리는 절차입니다.");
        }
        if (lowerCode.includes("similarity_search")) {
          outputs.push("› 벡터 유사도 검색 결과: Top 1: '코딩 공부를 시작하는 올바른 로직'");
        }

        if (outputs.length === 0) {
          outputs.push("› 실행 완료 (리턴 코드 0)");
        }
      } else if (activeLangMode === "text/x-sql") {
        if (lowerCode.includes("selectcustomername,countryfromcustomers")) {
          outputs.push("CustomerName | Country");
          outputs.push("------------ | -------");
          outputs.push("김철수       | Korea");
          outputs.push("Alice Smith  | USA");
        } else if (lowerCode.includes("select*fromcustomerswherecountry='korea'") || lowerCode.includes('select*fromcustomerswherecountry="korea"')) {
          outputs.push("CustomerID | CustomerName | Country");
          outputs.push("---------- | ------------ | -------");
          outputs.push("1          | 김철수       | Korea");
        } else {
          outputs.push("› 쿼리 처리 완료.");
        }
      } else if (activeLangMode === "text/x-csrc" || activeLangMode === "text/x-c++src" || activeLangMode === "text/x-csharp" || activeLangMode === "text/x-go" || activeLangMode === "rust") {
        if (lowerCode.includes("printf(") && lowerCode.includes("helloworld!\\n")) {
          outputs.push("Hello World!");
        } else if (lowerCode.includes("cout<<") && lowerCode.includes("hellocpp!")) {
          outputs.push("Hello C++!");
        } else if (lowerCode.includes("writeline(") && lowerCode.includes("helloc#console!")) {
          outputs.push("Hello C# Console!");
        } else if (lowerCode.includes("println(") && lowerCode.includes("hellogolang!")) {
          outputs.push("Hello Golang!");
        } else if (lowerCode.includes("println!(") && lowerCode.includes("hello,rustsafetyworld!")) {
          outputs.push("Hello, Rust safety world!");
        } else {
          outputs.push("› 컴파일 및 실행 완료 (0)");
        }
      } else if (activeLangMode === "text/x-java") {
        if (lowerCode.includes("system.out.println(") && lowerCode.includes("hello,javaworld!")) {
          outputs.push("Hello, Java World!");
        } else {
          outputs.push("› Main 스레드 실행이 정상 완료되었습니다.");
        }
      } else if (activeLangMode === "javascript") {
        // console.log() 구문을 찾아 가상 출력으로 전송
        const logRegex = /console\.log\((.*?)\)/g;
        let match;
        while ((match = logRegex.exec(code)) !== null) {
          let val = match[1].trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          outputs.push(val);
        }
        if (outputs.length === 0) {
          outputs.push("› 실행 완료 (출력을 보려면 console.log('메시지')를 작성해 보세요!)");
        }
      }

      elOverlayConsole.innerHTML = outputs.map(line => `<div class="console-line">› ${line}</div>`).join("");
    }, 300);
  }
}

// --- 7. Progress Tracking ---
function saveProgress() {
  localStorage.setItem("beginner_developer_progress_v9", JSON.stringify(userProgress));
}

function loadProgress() {
  const data = localStorage.getItem("beginner_developer_progress_v9");
  if (data) {
    userProgress = JSON.parse(data);
  }
}

function silentRenderCheckmarks() {
  document.querySelectorAll(".toc-item").forEach(item => {
    const hIdx = parseInt(item.id.replace("toc-item-", ""));
    const course = TEXTBOOK[activeCourseIdx];
    const chap = course.chapters[hIdx];
    const isCompleted = userProgress[`${course.courseId}_${chap.id}`];
    
    if (isCompleted) {
      item.classList.add("completed");
      item.style.fontWeight = "700";
    }
  });
}

function updateProgressUI() {
  // progress-bar elements removed as per user request
}
