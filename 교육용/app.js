/* -------------------------------------------------------------
 * 왕초보 개발자 튜토리얼 엔진 (40대 과목 & 전원 실습 에디터 카드 탑재 버전)
 * ------------------------------------------------------------- */

// =====================================================
// 과목별 교육 타입 매핑
// A = 코드 에디터 빈칸 채우기 (기본)
// B = 가상 터미널 명령어 입력
// D = 객관식 개념 퀴즈
// =====================================================
const COURSE_TYPE_MAP = {
  "home": "A",
  "html": "A", "css": "A", "js": "A", "typescript": "A",
  "react": "A", "vuejs": "A", "angular": "A", "nodejs": "A",
  "python": "A", "django": "A", "flask": "A", "fastapi": "A",
  "sql": "A", "mysql": "A", "postgresql": "A", "mongodb": "A", "redis": "A",
  "c": "A", "cpp": "A", "java": "A", "springboot": "A",
  "csharp": "A", "aspnet": "A", "go": "A", "rust": "A",
  "kotlin": "A", "swift": "A", "php": "A", "ruby": "A",
  "linux": "B", "git": "B", "docker": "B", "kubernetes": "B",
  "cicd": "B",
  "algorithms": "D", "network": "D",
  "ai-basic": "D", "llm": "D", "rag": "D"
};

// =====================================================
// 타입 D: 객관식 퀴즈 데이터
// =====================================================
const QUIZ_DATA = {
  "algorithms": [
    { q: "시간 복잡도 O(1)은 무엇을 의미하나요?", opts: ["입력이 커질수록 시간이 선형 증가", "입력 크기와 무관하게 항상 일정한 시간", "입력의 제곱에 비례하는 시간", "입력에 로그 비례하는 시간"], ans: 1, exp: "O(1)은 배열의 인덱스 접근처럼 입력 크기와 무관하게 항상 같은 속도로 실행됩니다.", hint: "숫자 1은 '상수'를 의미합니다." },
    { q: "버블 정렬(Bubble Sort)의 최악 시간 복잡도는?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: 2, exp: "버블 정렬은 인접 요소를 반복 비교하므로 최악의 경우 n×(n-1)/2번 비교 = O(n²)입니다.", hint: "이중 루프(for문 2개)를 사용하는 정렬 방식입니다." },
    { q: "이진 탐색(Binary Search)이 동작하려면 배열이 어떤 상태여야 하나요?", opts: ["무작위 순서", "내림차순 정렬", "오름차순 또는 내림차순으로 정렬된 상태", "중복 없는 상태"], ans: 2, exp: "이진 탐색은 정렬된 배열을 반으로 나눠 탐색하므로 반드시 정렬이 되어있어야 합니다.", hint: "사전에서 단어를 찾을 때, 단어들이 가나다순으로 '어떻게' 되어있는지 생각해보세요." },
    { q: "스택(Stack) 자료구조의 특성은?", opts: ["FIFO (First In, First Out)", "LIFO (Last In, First Out)", "임의 접근 가능", "양방향 삽입/삭제"], ans: 1, exp: "스택은 나중에 넣은 것이 먼저 나오는 LIFO(후입선출) 구조입니다. 함수 호출 스택이 대표적입니다.", hint: "프링글스 과자통이나 브라우저 뒤로가기를 떠올려보세요." },
    { q: "큐(Queue) 자료구조의 특성은?", opts: ["LIFO (Last In, First Out)", "임의 접근 가능", "FIFO (First In, First Out)", "양방향 삽입만 가능"], ans: 2, exp: "큐는 먼저 넣은 것이 먼저 나오는 FIFO(선입선출) 구조입니다. 줄 서기와 같습니다.", hint: "맛집에 줄을 서면 누가 먼저 들어가나요?" },
    { q: "재귀(Recursion) 함수에서 반드시 필요한 것은?", opts: ["전역 변수", "종료 조건(Base Case)", "클래스 상속", "동적 배열"], ans: 1, exp: "재귀 함수는 자기 자신을 호출하므로 반드시 종료 조건(Base Case)이 없으면 무한 루프에 빠집니다.", hint: "영원히 끝나지 않는 루프를 막으려면 무엇이 필요할까요?" },
    { q: "해시 테이블(Hash Table)의 평균 탐색 시간 복잡도는?", opts: ["O(n)", "O(n²)", "O(log n)", "O(1)"], ans: 3, exp: "해시 테이블은 키를 해시 함수로 변환해 바로 접근하므로 평균 O(1)의 탐색 속도를 가집니다.", hint: "키(Key)를 알면 값을 '즉시' 찾을 수 있습니다." },
    { q: "퀵 정렬(Quick Sort)의 평균 시간 복잡도는?", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: 1, exp: "퀵 정렬은 피벗을 기준으로 분할 정복하여 평균 O(n log n)의 성능을 발휘합니다.", hint: "가장 효율적이고 대중적으로 쓰이는 정렬 알고리즘의 평균 속도입니다." },
    { q: "동적 프로그래밍(Dynamic Programming)의 핵심 아이디어는?", opts: ["모든 경우의 수를 완전 탐색", "이미 계산한 결과를 저장해 재사용", "데이터를 정렬 후 탐색", "그리디 선택으로 최적해 도출"], ans: 1, exp: "DP는 중복되는 부분 문제의 결과를 메모이제이션(캐싱)하여 불필요한 재계산을 방지합니다.", hint: "피보나치 수열을 빠르게 계산할 때 메모이제이션(Memoization)을 사용합니다." },
    { q: "그래프의 너비 우선 탐색(BFS)에서 사용하는 자료구조는?", opts: ["스택(Stack)", "우선순위 큐", "큐(Queue)", "연결 리스트"], ans: 2, exp: "BFS는 레벨 순서로 탐색하며 큐(FIFO)를 사용합니다. 스택을 사용하면 DFS가 됩니다.", hint: "가장 먼저 방문한 노드의 이웃부터 차례대로 탐색합니다." },
    { q: "깊이 우선 탐색(DFS)에서 사용하는 자료구조는?", opts: ["큐(Queue)", "스택(Stack) 또는 재귀함수", "우선순위 큐", "해시 맵"], ans: 1, exp: "DFS는 한 경로로 깊게 파고들기 때문에 스택(후입선출)이나 재귀를 사용합니다.", hint: "미로찾기에서 한 길로 쭉 가다가 막히면 '돌아나오는' 구조를 생각해보세요." },
    { q: "선택 정렬(Selection Sort)의 특징은?", opts: ["시간 복잡도가 항상 O(n log n)", "가장 작은 값을 찾아 맨 앞으로 이동시킴", "분할 정복 사용", "추가적인 배열 메모리 필요"], ans: 1, exp: "선택 정렬은 전체에서 최솟값을 찾아 첫 번째와 바꾸는 식의 O(n²) 정렬입니다.", hint: "가장 좋은 것을 '선택'해서 맨 앞자리와 바꿉니다." },
    { q: "삽입 정렬(Insertion Sort)이 유리한 경우는?", opts: ["완전히 역순으로 정렬된 경우", "데이터가 랜덤하게 섞인 경우", "데이터가 거의 정렬되어 있는 경우", "데이터 양이 매우 많은 경우"], ans: 2, exp: "거의 정렬된 배열에서는 비교/이동이 적어 O(n)에 가까운 속도를 냅니다.", hint: "트럼프 카드를 한 장씩 뽑아 원래 있던 카드들 사이 알맞은 위치에 '끼워 넣는' 방식입니다." },
    { q: "그래프에서 최단 경로를 찾는 알고리즘이 아닌 것은?", opts: ["다익스트라(Dijkstra)", "벨만-포드(Bellman-Ford)", "플로이드-워셜(Floyd-Warshall)", "크루스칼(Kruskal)"], ans: 3, exp: "크루스칼은 '최소 신장 트리(MST)'를 찾는 알고리즘입니다.", hint: "내비게이션 기능과 거리가 먼 것을 고르세요." },
    { q: "병합 정렬(Merge Sort)의 핵심 원리는?", opts: ["탐욕법(Greedy)", "동적 계획법(DP)", "분할 정복(Divide & Conquer)", "백트래킹"], ans: 2, exp: "병합 정렬은 리스트를 반으로 나눈 뒤(분할), 정렬하며 합치는(정복) 알고리즘입니다.", hint: "어려운 문제를 작은 문제로 '쪼개고' 다시 '합치는' 전략입니다." },
    { q: "트리(Tree) 자료구조의 특징으로 틀린 것은?", opts: ["사이클이 없는 연결 그래프", "계층적인 구조를 가짐", "모든 노드는 무조건 2개의 자식을 가짐", "루트 노드가 하나 존재함"], ans: 2, exp: "2개의 자식만 가지는 것은 '이진 트리'이며, 일반적인 트리는 여러 자식을 가질 수 있습니다.", hint: "가족용 족보(가계도)를 그릴 때 자녀가 꼭 2명이어야만 할까요?" },
    { q: "알고리즘의 성능을 평가할 때 가장 많이 쓰이는 표기법은?", opts: ["오메가 표기법(Ω)", "빅오 표기법(Big-O)", "세타 표기법(Θ)", "소문자 오 표기법(o)"], ans: 1, exp: "최악의 경우를 상한으로 표현하여 안전한 성능 보장을 하는 Big-O 표기법을 가장 많이 씁니다.", hint: "영어 알파벳 대문자 'O'를 사용하는 표기법입니다." },
    { q: "그리디(Greedy) 알고리즘의 설명으로 맞는 것은?", opts: ["항상 전체 최적해를 보장함", "과거의 선택을 다시 번복함", "매 순간 가장 좋아 보이는 것만 선택", "모든 경우의 수를 전부 탐색함"], ans: 2, exp: "탐욕법은 매 순간 최적을 고르지만 최종 결과가 항상 최적해라는 보장은 없습니다.", hint: "'탐욕스러운' 이라는 단어의 의미처럼, 눈앞의 이익만 좇는 방식입니다." },
    { q: "자료구조 '힙(Heap)'이 주로 쓰이는 곳은?", opts: ["최단 경로 추적", "우선순위 큐 구현", "문자열 검색", "해시 테이블 충돌 해결"], ans: 1, exp: "힙은 최댓값/최솟값을 빠르게 찾기 위한 완전 이진 트리로, 우선순위 큐에 사용됩니다.", hint: "응급실 환자처럼 '가장 순위가 높은' 데이터를 빨리 꺼내야 할 때 씁니다." },
    { q: "백트래킹(Backtracking) 기법을 가장 잘 설명한 것은?", opts: ["모든 길을 일단 끝까지 다 가봄", "가능성이 없는 길은 되돌아가서 다른 길을 찾음", "랜덤하게 경로를 선택함", "이미 푼 문제는 저장해둠"], ans: 1, exp: "조건을 만족하지 않으면 이전 단계로 돌아가(Backtrack)치기 때문에 탐색 횟수를 줄입니다.", hint: "미로에서 막다른 골목에 다다르면 어떻게 하나요?" }
  ],
  "network": [
    { q: "HTTP 상태코드 404는 무엇을 의미하나요?", opts: ["서버 내부 오류", "요청 성공", "요청한 리소스를 찾을 수 없음", "리다이렉션"], ans: 2, exp: "404 Not Found는 클라이언트가 요청한 URL이나 리소스가 서버에 존재하지 않는다는 의미입니다.", hint: "인터넷을 하다가 '페이지를 찾을 수 없습니다'라는 화면에서 본 숫자입니다." },
    { q: "TCP와 UDP의 핵심 차이점은?", opts: ["TCP는 빠르고 UDP는 느리다", "TCP는 연결 지향(신뢰성), UDP는 비연결(빠름)", "TCP는 암호화되고 UDP는 평문", "UDP는 파일 전송에만 사용"], ans: 1, exp: "TCP는 3-way handshake로 연결 확립 후 신뢰성 있게 전송하고, UDP는 빠르지만 순서/도달을 보장하지 않습니다.", hint: "TCP는 등기우편처럼 확실히 전달하고, UDP는 일반우편처럼 빠르지만 분실될 수 있습니다." },
    { q: "DNS(Domain Name System)의 역할은?", opts: ["IP 주소를 도메인 이름으로 변환", "도메인 이름을 IP 주소로 변환", "데이터 암호화 처리", "패킷 라우팅 경로 결정"], ans: 1, exp: "DNS는 사람이 읽기 쉬운 도메인(예: google.com)을 컴퓨터가 이해하는 IP 주소로 변환하는 시스템입니다.", hint: "인터넷의 전화번호부 같은 역할입니다. google.com을 숫자로 바꿔줍니다." },
    { q: "OSI 7계층 중 HTTP/HTTPS가 동작하는 계층은?", opts: ["전송 계층 (4계층)", "네트워크 계층 (3계층)", "응용 계층 (7계층)", "데이터링크 계층 (2계층)"], ans: 2, exp: "HTTP, FTP, SMTP 등 사용자 애플리케이션 프로토콜은 OSI 모델의 7계층(응용 계층)에서 동작합니다.", hint: "사용자(Application)와 직접 맞닿아 있는 가장 높은 계층입니다." },
    { q: "HTTPS에서 'S'가 의미하는 것은?", opts: ["Secure: TLS/SSL 암호화 적용", "Speed: 빠른 전송 프로토콜", "Server: 서버 사이드 처리", "Static: 정적 콘텐츠 전용"], ans: 0, exp: "HTTPS는 HTTP에 TLS(구 SSL) 암호화를 추가하여 도청·위변조를 방지합니다.", hint: "자물쇠 아이콘이 뜻하는 '안전함'을 영어로 생각해보세요." },
    { q: "로드 밸런서(Load Balancer)의 역할은?", opts: ["데이터베이스 쿼리 최적화", "여러 서버에 트래픽을 분산시켜 과부하 방지", "코드를 자동 배포하는 시스템", "DNS 레코드 관리"], ans: 1, exp: "로드 밸런서는 들어오는 요청을 여러 서버에 분배하여 단일 서버 과부하를 방지하고 가용성을 높입니다.", hint: "이름 그대로 부하(Load)를 균형 있게 나눠주는(Balance) 기기입니다." },
    { q: "REST API에서 DELETE 메서드의 용도는?", opts: ["데이터 조회", "새 데이터 생성", "기존 데이터 수정", "리소스 삭제"], ans: 3, exp: "HTTP 메서드: GET(조회), POST(생성), PUT/PATCH(수정), DELETE(삭제)입니다.", hint: "DELETE라는 단어 자체의 의미를 생각해보세요." },
    { q: "쿠키(Cookie)와 세션(Session)의 차이는?", opts: ["쿠키는 서버에, 세션은 클라이언트에 저장", "쿠키는 클라이언트에, 세션은 서버에 저장", "둘 다 데이터베이스에 저장", "쿠키는 암호화되고 세션은 평문"], ans: 1, exp: "쿠키는 브라우저(클라이언트)에 저장되며, 세션 데이터는 서버에 저장되고 클라이언트는 세션 ID만 쿠키로 보관합니다.", hint: "쿠키는 내 브라우저에 저장되는 파일이고, 세션은 서버의 메모리에 저장됩니다." },
    { q: "WebSocket이 HTTP와 다른 점은?", opts: ["단방향 통신만 지원", "요청-응답 사이클 없이 양방향 실시간 통신 가능", "HTTPS보다 더 안전", "정적 파일만 전송 가능"], ans: 1, exp: "WebSocket은 한 번 연결 후 서버와 클라이언트가 자유롭게 메시지를 주고받을 수 있는 양방향 프로토콜입니다.", hint: "채팅 앱처럼 실시간으로 계속 데이터를 주고받아야 할 때 씁니다." },
    { q: "CDN(Content Delivery Network)의 목적은?", opts: ["데이터베이스 복제", "사용자와 가까운 서버에서 콘텐츠 제공으로 속도 향상", "코드를 자동 컴파일", "API 요청 수 제한"], ans: 1, exp: "CDN은 전 세계 엣지 서버에 콘텐츠를 캐싱하여 사용자와 가장 가까운 서버에서 빠르게 제공합니다.", hint: "멀리 있는 서버 대신 가장 가까운 중계소에서 데이터를 받아오는 원리입니다." },
    { q: "IP 주소(IPv4)의 길이는 몇 비트인가요?", opts: ["16비트", "32비트", "64비트", "128비트"], ans: 1, exp: "IPv4는 32비트로 약 43억 개의 주소를 가지며, 고갈 문제로 128비트인 IPv6가 등장했습니다.", hint: "4바이트(Byte) 길이를 가집니다. 4 * 8은 얼마일까요?" },
    { q: "포트(Port) 번호에 대한 설명으로 틀린 것은?", opts: ["0번부터 65535번까지 있다", "HTTP의 기본 포트는 80이다", "컴퓨터 내의 특정 프로그램(프로세스)을 식별한다", "HTTPS의 기본 포트는 8080이다"], ans: 3, exp: "HTTPS의 기본 포트는 443번입니다.", hint: "웹 브라우저가 보안 통신(HTTPS)을 할 때 쓰는 기본 숫자를 떠올려보세요." },
    { q: "라우터(Router)의 주된 역할은?", opts: ["아날로그 신호를 디지털로 변환", "서로 다른 네트워크 간의 데이터(패킷) 전달 경로 지정", "같은 네트워크 안에서만 데이터 방송(Broadcast)", "단순히 신호 세기만 증폭"], ans: 1, exp: "라우터는 IP 주소를 기반으로 최적의 경로를 찾아 패킷을 전달(라우팅)하는 3계층 장비입니다.", hint: "길 안내를 해주는 내비게이션(경로 지정자) 역할을 합니다." },
    { q: "맥(MAC) 주소란 무엇인가요?", opts: ["웹사이트의 영문 이름", "인터넷 서비스 제공자의 고유 번호", "네트워크 카드(NIC)에 부여된 고유한 하드웨어 주소", "이메일 서버 주소"], ans: 2, exp: "MAC 주소는 기기가 공장에서 생산될 때 부여받는 48비트 물리적 주소입니다.", hint: "스마트폰이나 컴퓨터 부품(하드웨어)이 공장에서 태어날 때 받는 주민등록번호입니다." },
    { q: "PING 명령어가 사용하는 프로토콜은?", opts: ["TCP", "UDP", "ICMP", "HTTP"], ans: 2, exp: "Ping은 ICMP(인터넷 제어 메시지 프로토콜)의 Echo Request를 보내 네트워크 상태를 점검합니다.", hint: "에러 메시지나 제어 메시지를 전달하는 프로토콜입니다." },
    { q: "서브넷 마스크(Subnet Mask)의 목적은?", opts: ["IP 주소 숨기기", "네트워크 주소와 호스트 주소를 구분하기 위해", "데이터 암호화", "포트 번호 할당"], ans: 1, exp: "서브넷 마스크는 하나의 IP 주소에서 어느 부분이 네트워크 ID이고 어느 부분이 호스트 ID인지 나눕니다.", hint: "큰 네트워크를 작은 네트워크(서브넷)로 쪼갤 때 사용하는 '마스크'입니다." },
    { q: "VPN(Virtual Private Network)이란?", opts: ["공용 네트워크를 사설 네트워크처럼 안전하게 사용하는 기술", "웹 브라우저 전용 암호화 프로그램", "컴퓨터 바이러스를 잡는 백신", "무선 공유기의 다른 이름"], ans: 0, exp: "VPN은 인터넷 같은 공중망에 가상의 터널을 뚫어 암호화 통신을 하는 '가상 사설망' 기술입니다.", hint: "해외 우회 접속이나 재택근무 시 회사 사내망에 접속할 때 쓰는 기술입니다." },
    { q: "HTTP 상태코드 500은 무엇을 의미하나요?", opts: ["클라이언트 요청 오류", "서버 내부 오류", "권한 없음", "페이지 이동"], ans: 1, exp: "5xx 코드는 서버 측 오류를 뜻하며, 500 Internal Server Error는 서버 코드나 DB 연동 등에 문제가 생겼을 때 발생합니다.", hint: "개발자가 코드를 잘못 짜서 서버가 뻗었을 때 나오는 번호입니다." },
    { q: "CORS(Cross-Origin Resource Sharing) 에러가 발생하는 이유는?", opts: ["서버 전원이 꺼져 있어서", "서로 다른 도메인/포트 간에 API 요청을 보안상 차단해서", "비밀번호가 틀려서", "데이터베이스 용량이 꽉 차서"], ans: 1, exp: "브라우저는 보안상 기본적으로 출처(Origin)가 다르면 API 호출을 막으며, 서버에서 CORS 허용 헤더를 줘야 풀립니다.", hint: "프론트엔드 개발자들이 프론트(localhost:3000)에서 백엔드(localhost:8080)로 통신할 때 자주 마주치는 악명 높은 에러입니다." },
    { q: "브로드캐스트(Broadcast) 통신 방식이란?", opts: ["1:1 통신", "1:특정 그룹 통신", "네트워크 안의 모든 기기에게 통신(1:All)", "서버 간의 비밀 통신"], ans: 2, exp: "브로드캐스트는 방송국이 전파를 쏘듯, 로컬 네트워크에 있는 모든 장비에게 메시지를 뿌리는 방식입니다.", hint: "동네 방송 스피커처럼 모두에게 한꺼번에 외치는 방식입니다." }
  ],
  "ai-basic": [
    { q: "지도 학습(Supervised Learning)이란?", opts: ["레이블 없는 데이터에서 패턴 탐색", "입력-정답 쌍으로 모델을 학습", "에이전트가 보상으로 학습", "사람이 규칙을 직접 코딩"], ans: 1, exp: "지도 학습은 (X, Y) 쌍 데이터로 f(X)≈Y를 학습합니다. 스팸 분류, 집값 예측이 대표적입니다.", hint: "선생님이 정답(레이블)을 알려주면서 가르치는 학습 방식입니다." },
    { q: "과적합(Overfitting)이란 무엇인가요?", opts: ["모델이 훈련 데이터에 너무 잘 맞아 새 데이터에 일반화 실패", "모델이 너무 단순해 훈련도 잘 못하는 상태", "데이터가 너무 많은 상태", "학습률이 너무 높은 상태"], ans: 0, exp: "과적합은 모델이 훈련 데이터의 노이즈까지 외워 새로운 데이터에 성능이 떨어지는 현상입니다. 드롭아웃, 정규화로 방지합니다.", hint: "모의고사 기출문제만 달달 외워서 실제 수능에서는 점수가 안 나오는 현상과 같습니다." },
    { q: "신경망에서 활성화 함수(Activation Function)의 역할은?", opts: ["데이터를 정규화", "비선형성을 추가하여 복잡한 패턴 학습 가능", "학습률을 자동 조정", "파라미터를 초기화"], ans: 1, exp: "ReLU, Sigmoid 등 활성화 함수가 없으면 여러 층을 쌓아도 선형 변환만 되어 복잡한 패턴을 학습하지 못합니다.", hint: "단순한 직선이 아니라 곡선처럼 복잡한 패턴을 풀게 해주는 장치입니다." },
    { q: "비지도 학습(Unsupervised Learning)의 대표적인 예는?", opts: ["이미지 분류", "K-means 클러스터링", "선형 회귀", "의사결정 트리"], ans: 1, exp: "클러스터링은 레이블 없이 데이터의 유사성으로 그룹을 찾습니다. K-means, DBSCAN 등이 대표적입니다.", hint: "정답 없이 데이터의 특징만 보고 비슷한 것끼리 묶는 군집화(Clustering)가 대표적입니다." },
    { q: "강화 학습(Reinforcement Learning)에서 '에이전트'는?", opts: ["학습 데이터셋", "환경에서 행동하며 보상을 최대화하는 학습 주체", "신경망의 하이퍼파라미터", "손실 함수"], ans: 1, exp: "강화 학습에서 에이전트는 환경(Environment)과 상호작용하며 보상(Reward)을 최대화하는 정책(Policy)을 학습합니다.", hint: "게임을 플레이하면서 점수(보상)를 얻으려 노력하는 플레이어입니다." },
    { q: "CNN(Convolutional Neural Network)은 주로 어떤 데이터에 강한가요?", opts: ["텍스트 시퀀스 데이터", "이미지/영상 데이터", "시계열 주가 데이터", "관계형 데이터베이스 데이터"], ans: 1, exp: "CNN은 합성곱 연산으로 이미지의 지역적 특징(엣지, 패턴)을 계층적으로 추출하여 이미지 인식에 탁월합니다.", hint: "컴퓨터 비전(얼굴 인식, 물체 식별) 분야를 평정한 알고리즘입니다." },
    { q: "전이 학습(Transfer Learning)이란?", opts: ["데이터를 다른 형식으로 변환", "이미 학습된 모델을 새 태스크에 재활용", "여러 모델의 결과를 앙상블", "학습 데이터를 증강"], ans: 1, exp: "ImageNet으로 학습된 ResNet을 의료 이미지에 재학습하는 것처럼, 사전 학습 지식을 새 도메인에 활용합니다.", hint: "자전거를 탈 줄 아는 사람이 오토바이 타는 법을 쉽게 배우는 것과 비슷합니다." },
    { q: "배치 정규화(Batch Normalization)의 목적은?", opts: ["학습 데이터 개수 증가", "학습을 안정화하고 속도를 향상시킴", "모델 크기를 줄임", "과적합을 완전히 제거"], ans: 1, exp: "배치 정규화는 각 레이어의 입력 분포를 정규화하여 기울기 소실 문제를 완화하고 학습을 안정·가속합니다.", hint: "학습 과정의 안정성을 크게 높여 속도까지 빠르게 만듭니다." },
    { q: "정밀도(Precision)와 재현율(Recall) 중 스팸 필터에서 더 중요한 것은?", opts: ["재현율 (정상 메일이 스팸으로 분류되면 안 됨)", "정밀도 (스팸으로 분류한 것이 실제로 스팸이어야 함)", "둘 다 동일하게 중요", "둘 다 중요하지 않음"], ans: 1, exp: "스팸 필터는 정상 메일을 스팸으로 잘못 분류(False Positive)하면 안 되므로 정밀도가 더 중요합니다.", hint: "중요한 업무 메일이 스팸함에 들어가 버리면 큰일납니다." },
    { q: "Epoch(에포크)란 무엇인가요?", opts: ["학습률의 다른 이름", "전체 훈련 데이터를 한 번 전부 학습하는 단위", "신경망 한 층의 뉴런 수", "손실 함수의 최솟값"], ans: 1, exp: "1 Epoch = 전체 훈련 데이터를 한 바퀴 학습. 보통 수십~수백 Epoch을 반복하며 모델을 최적화합니다.", hint: "수험생이 문제집 전체를 처음부터 끝까지 한 번 다 푸는 것과 같습니다." },
    { q: "손실 함수(Loss Function)의 역할은?", opts: ["모델의 학습 속도를 조절", "모델의 예측값과 실제 정답 간의 오차를 계산", "데이터셋을 훈련/테스트용으로 분할", "학습률을 자동으로 감소시킴"], ans: 1, exp: "손실 함수는 모델이 얼마나 틀렸는지를 나타내는 지표로, 이를 최소화하는 방향으로 가중치가 업데이트됩니다.", hint: "내가 찍은 답과 실제 정답이 얼마나 차이 나는지 채점해주는 기준입니다." },
    { q: "경사 하강법(Gradient Descent)은 무엇을 하기 위한 방법인가요?", opts: ["데이터 정규화", "손실 함수의 최솟값을 찾아 모델의 가중치를 업데이트", "신경망의 층(레이어) 수를 결정", "활성화 함수 선택"], ans: 1, exp: "경사 하강법은 산을 내려가듯 기울기(미분값)의 반대 방향으로 이동하며 손실을 최소화하는 최적화 기법입니다.", hint: "눈을 가린 채로 산의 가장 깊은 골짜기(최솟값)를 찾아 내려가는 방법론입니다." },
    { q: "RNN(Recurrent Neural Network)이 가장 잘 다루는 데이터는?", opts: ["고해상도 이미지", "테이블 형태의 정형 데이터", "시간의 흐름이 있는 시계열/텍스트 시퀀스 데이터", "랜덤 노이즈 데이터"], ans: 2, exp: "RNN은 이전 상태의 정보를 현재 계산에 사용(순환)하므로, 과거 맥락이 중요한 텍스트나 시계열 예측에 적합합니다.", hint: "단어의 순서, 주식 차트처럼 '순서나 시간'이 중요한 데이터를 잘 다룹니다." },
    { q: "하이퍼파라미터(Hyperparameter)란?", opts: ["학습을 통해 모델 스스로 찾아내는 가중치 값", "사람(개발자)이 학습 전에 미리 설정해줘야 하는 설정값", "테스트 데이터의 정답", "서버의 메모리 용량"], ans: 1, exp: "학습률(Learning Rate), 에포크(Epoch), 배치 크기(Batch Size) 등은 모델이 스스로 배우지 못해 사람이 지정해야 하는 하이퍼파라미터입니다.", hint: "에어컨 온도 설정처럼 사람이 직접 세팅해줘야 하는 값입니다." },
    { q: "데이터 스케일링(Scaling) 또는 정규화가 필요한 이유는?", opts: ["데이터 크기를 늘리기 위해", "특성(Feature) 간의 단위나 값의 범위 차이를 줄여 학습을 원활하게 하려고", "메모리 사용량을 늘리기 위해", "과적합을 유도하기 위해"], ans: 1, exp: "몸무게(kg)와 키(cm)처럼 단위가 다르면 모델이 잘못된 가중치를 부여할 수 있어 0~1 사이 등으로 범위를 맞춰줍니다.", hint: "키 180cm와 몸무게 70kg을 공평하게 비교하려면 기준점을 맞춰야 합니다." },
    { q: "드롭아웃(Dropout)이란 무엇인가요?", opts: ["학습을 중간에 포기하는 것", "과적합 방지를 위해 학습 중 무작위로 일부 뉴런을 끄고 학습하는 기법", "데이터 일부를 삭제하는 것", "모델의 층을 줄이는 것"], ans: 1, exp: "학습할 때 무작위로 일부 뉴런의 출력을 0으로 만들어(끄고), 특정 뉴런에만 과도하게 의존하는 과적합을 방지합니다.", hint: "일부 학생이 결석해도 반 전체가 성적을 유지할 수 있도록 훈련시키는 방법입니다." },
    { q: "데이터셋을 Train, Validation, Test 3가지로 나누는 이유는?", opts: ["데이터 용량을 분산하기 위해", "Validation으로 하이퍼파라미터를 튜닝하고, Test로 최종 성능만 공정하게 평가하기 위해", "무조건 3배 빠른 학습을 위해", "훈련 과정에서 에러를 방지하기 위해"], ans: 1, exp: "모의고사(Validation)로 약점을 보완하고, 최종 수능(Test)으로 진짜 실력을 평가하는 원리와 같습니다.", hint: "평소 연습문제, 모의고사, 실전 수능시험으로 나누는 이유를 생각해보세요." },
    { q: "원-핫 인코딩(One-Hot Encoding)이란?", opts: ["모든 데이터를 1로 바꾸는 것", "범주형 데이터를 0과 1로만 이루어진 벡터로 변환하는 기법", "이미지 색상을 흑백으로 변환", "문서에서 핫(Hot)한 키워드를 추출"], ans: 1, exp: "사과=[1,0,0], 바나나=[0,1,0] 처럼 해당 범주만 1이고 나머진 0인 벡터로 변환하여 모델이 크기/순서로 착각하지 않게 합니다.", hint: "사과=1, 바나나=2로 번호를 매기면 바나나가 사과보다 2배 크다고 AI가 오해하는 걸 막아줍니다." },
    { q: "앙상블(Ensemble) 학습이란?", opts: ["한 모델을 아주 깊게 쌓는 것", "여러 개의 약한 모델을 결합하여 하나의 강력한 예측 모델을 만드는 기법", "가장 빠른 모델 하나만 남기는 것", "모델의 가중치를 무작위로 섞는 것"], ans: 1, exp: "랜덤 포레스트(Random Forest)처럼 여러 모델의 투표나 평균을 통해 단일 모델보다 더 정확하고 안정적인 예측을 합니다.", hint: "백지장도 맞들면 낫다, 집단 지성을 이용하는 방식입니다." },
    { q: "인공지능 모델 평가 지표 중 F1-Score란?", opts: ["정밀도와 재현율의 조화평균", "정답을 맞춘 전체 비율(Accuracy)", "손실 함수의 최솟값", "모델의 추론 속도"], ans: 0, exp: "데이터 불균형이 심할 때 정밀도(Precision)와 재현율(Recall) 중 하나만 높게 나오는 것을 방지하기 위해 조화평균을 씁니다.", hint: "정밀도와 재현율, 두 마리 토끼를 다 잡고 싶을 때 보는 점수입니다." }
  ],
  "llm": [
    { q: "LLM(Large Language Model)의 핵심 구조는?", opts: ["CNN (합성곱 신경망)", "RNN (순환 신경망)", "트랜스포머(Transformer)", "결정 트리"], ans: 2, exp: "GPT, BERT 등 현대 LLM은 2017년 'Attention is All You Need'에서 제안된 트랜스포머 아키텍처를 기반으로 합니다.", hint: "2017년 구글이 발표한 논문 'Attention is all you need'에 나온 구조입니다." },
    { q: "토큰(Token)이란 무엇인가요?", opts: ["모델의 가중치 파라미터", "LLM이 텍스트를 처리하는 최소 단위(단어 조각)", "GPU 메모리 단위", "API 호출 횟수"], ans: 1, exp: "'Hello World'는 ['Hello', ' World'] 등 토큰으로 분해됩니다. LLM의 입출력 비용은 토큰 수로 계산됩니다.", hint: "보통 1개의 영어 단어는 1~1.5개의 이것으로 쪼개집니다." },
    { q: "프롬프트 엔지니어링(Prompt Engineering)이란?", opts: ["LLM 모델을 재학습시키는 기술", "LLM에게 더 나은 결과를 얻도록 입력(프롬프트)을 설계하는 기술", "GPU 최적화 기법", "텍스트 데이터 전처리"], ans: 1, exp: "같은 모델도 어떻게 질문하느냐에 따라 출력이 크게 달라집니다. 역할 부여, 예시 제공, 단계적 사고 유도 등이 핵심 기법입니다.", hint: "인공지능에게 질문을 얼마나 '잘' 던지는지에 대한 기술입니다." },
    { q: "파인튜닝(Fine-tuning)과 프롬프트 엔지니어링의 차이는?", opts: ["파인튜닝은 프롬프트만 수정, 엔지니어링은 가중치 수정", "파인튜닝은 모델 가중치 재학습, 엔지니어링은 프롬프트 설계", "둘 다 동일한 기술", "파인튜닝은 무료, 엔지니어링은 유료"], ans: 1, exp: "파인튜닝은 특정 도메인 데이터로 모델 파라미터를 업데이트하고, 프롬프트 엔지니어링은 입력만 최적화합니다.", hint: "파인튜닝은 두뇌(모델) 자체를 수술하는 것이고, 프롬프트 엔지니어링은 질문 방식만 바꾸는 것입니다." },
    { q: "컨텍스트 윈도우(Context Window)란?", opts: ["화면 창 크기", "LLM이 한 번에 처리할 수 있는 최대 토큰 수", "모델의 파라미터 수", "GPU 메모리 크기"], ans: 1, exp: "GPT-4의 컨텍스트 윈도우는 128K 토큰입니다. 이 범위를 넘는 내용은 모델이 '잊어버립니다'.", hint: "LLM의 '단기 기억력' 한계와 비슷합니다." },
    { q: "할루시네이션(Hallucination)이란?", opts: ["LLM이 창의적 아이디어를 생성하는 능력", "LLM이 사실과 다른 내용을 자신 있게 생성하는 현상", "모델이 응답을 거부하는 현상", "토큰 한도 초과 오류"], ans: 1, exp: "LLM은 확률적으로 다음 토큰을 예측하므로, 학습 데이터에 없는 사실을 그럴듯하게 지어내는 오류가 발생합니다.", hint: "인공지능이 거짓말을 그럴싸하게 지어내는 '환각' 현상을 말합니다." },
    { q: "Few-shot 학습이란?", opts: ["매우 적은 데이터로 모델을 처음부터 학습", "프롬프트에 몇 가지 예시를 제공하여 모델 유도", "모델 가중치를 동결하고 일부만 학습", "배치 크기를 줄인 학습 방법"], ans: 1, exp: "Few-shot은 프롬프트 안에 2~5개의 예시(입력→출력 쌍)를 넣어 모델이 패턴을 파악하도록 유도하는 기법입니다.", hint: "답변 방식을 맞추기 위해 2~3개의 예시를 미리 보여주는 기법입니다." },
    { q: "임베딩(Embedding)이란?", opts: ["모델 파라미터를 압축하는 기술", "텍스트를 의미를 담은 숫자 벡터로 변환", "GPU 메모리 최적화 기법", "데이터셋 레이블링 과정"], ans: 1, exp: "임베딩은 '사과'→[0.2, -0.5, 0.8, ...]처럼 단어/문장의 의미를 고차원 벡터로 표현하여 유사도 계산에 사용합니다.", hint: "단어나 문장을 컴퓨터가 연산하기 쉬운 숫자의 배열(벡터)로 바꾸는 과정입니다." },
    { q: "온도(Temperature) 파라미터가 낮을수록 LLM 출력은?", opts: ["더 창의적이고 다양해짐", "더 일관되고 결정론적이 됨", "더 빠르게 생성됨", "더 많은 토큰을 사용함"], ans: 1, exp: "Temperature=0에 가까울수록 항상 가장 확률 높은 토큰을 선택(결정론적), 높을수록 다양한 출력이 나옵니다.", hint: "이 수치가 0에 가까우면 덜 창의적이지만, 더 정확하고 일관된 답을 냅니다." },
    { q: "RLHF(Reinforcement Learning from Human Feedback)의 목적은?", opts: ["데이터 증강", "사람의 선호도 피드백으로 LLM이 더 유용하고 안전한 답변 생성", "모델 크기 압축", "추론 속도 향상"], ans: 1, exp: "ChatGPT 등에 사용된 RLHF는 사람이 좋은 답변을 선택하면 그 방향으로 강화학습하여 유용성·안전성을 높입니다.", hint: "ChatGPT가 놀랍도록 사람과 대화를 잘하게 만든 비결인 인간 피드백 기반 강화학습입니다." },
    { q: "어텐션 메커니즘(Attention Mechanism)의 핵심 아이디어는?", opts: ["모든 단어에 동일한 가중치를 부여", "문맥을 이해하기 위해 문장 내 어느 단어에 '집중'해야 할지 가중치를 계산", "단어를 무작위 순서로 섞음", "불필요한 단어를 전부 삭제"], ans: 1, exp: "트랜스포머의 근간인 어텐션은 단어들 간의 연관성을 계산하여, 대명사가 가리키는 주어 등을 정확히 파악하게 해줍니다.", hint: "이름 그대로 '무엇에 주의(Attention)를 기울일 것인가'를 정하는 기술입니다." },
    { q: "제로 샷(Zero-shot) 프롬프팅이란?", opts: ["예시를 하나도 주지 않고 곧바로 질문하여 답변을 유도하는 방식", "0개의 토큰을 사용하는 방식", "모델의 가중치를 0으로 초기화", "아무 답변도 반환하지 않게 하는 것"], ans: 0, exp: "Few-shot이 예시를 주는 것이라면, Zero-shot은 예시 없이 바로 '프랑스의 수도는?' 하고 묻는 방식입니다.", hint: "예시(Shot)를 0개 준다는 뜻입니다." },
    { q: "CoT(Chain of Thought) 프롬프팅이란?", opts: ["여러 개의 LLM을 체인처럼 연결", "모델에게 '단계별로 차근차근 생각해봐'라고 유도하여 논리적 추론 능력을 높이는 기법", "블록체인을 활용한 AI", "프롬프트 길이를 무한대로 늘리는 것"], ans: 1, exp: "'Let's think step by step'이라는 마법의 문장을 추가하면 모델이 스스로 중간 풀이 과정을 생성하며 정답률이 획기적으로 올라갑니다.", hint: "수학 문제를 풀 때 암산하지 말고 식을 쓰면서 풀라고 하는 것과 같습니다." },
    { q: "System Prompt(시스템 프롬프트)의 역할은?", opts: ["서버의 운영체제 제어", "LLM에게 '너는 친절한 번역가야'처럼 기본 페르소나와 규칙을 설정해주는 숨겨진 지시문", "사용자의 채팅 입력", "결제 시스템 연동"], ans: 1, exp: "ChatGPT의 바탕에 깔려 있는 '너는 OpenAI가 만든 AI야'와 같은 핵심 지침(가드레일)을 설정합니다.", hint: "배우에게 '너는 오늘부터 악당 역할이야'라고 대본 설정을 주는 것입니다." },
    { q: "파라미터(Parameter) 수(예: 7B, 13B, 70B)가 의미하는 것은?", opts: ["초당 생성하는 단어 수", "모델 내부에 존재하는 가중치(신경망 연결선)의 개수로, 뇌세포의 시냅스 수와 비슷함", "훈련에 사용된 문서의 개수", "서버 대수"], ans: 1, exp: "7B는 70억(Billion) 개의 파라미터를 의미하며, 보통 파라미터가 많을수록 더 똑똑하지만 무겁습니다.", hint: "이 숫자가 클수록 인공지능의 두뇌 용량이 크다고 볼 수 있습니다." },
    { q: "오픈소스 LLM의 대표적인 예가 아닌 것은?", opts: ["Meta의 Llama", "Mistral AI의 Mistral", "OpenAI의 GPT-4", "Alibaba의 Qwen"], ans: 2, exp: "Llama, Mistral, Qwen 등은 누구나 가중치를 다운로드할 수 있는 오픈소스/공개 모델이지만, GPT-4는 비공개(Closed) 상용 모델입니다.", hint: "소스코드가 꽁꽁 숨겨져 있고 API로만 돈을 받고 파는 모델을 고르세요." },
    { q: "양자화(Quantization)란 LLM에서 무엇을 뜻하나요?", opts: ["양자 컴퓨터 전용으로 변환", "가중치의 소수점 정밀도를 낮춰(예: 16bit -> 4bit) 모델의 용량과 VRAM 사용량을 크게 줄이는 기술", "텍스트를 암호화하는 기술", "학습 데이터를 2배로 불리는 것"], ans: 1, exp: "거대한 LLM을 개인용 그래픽카드나 노트북에서도 돌릴 수 있도록 화질 열화(압축)처럼 모델 크기를 줄이는 핵심 기술입니다.", hint: "고해상도 사진을 웹용으로 압축하듯, AI 모델을 가볍게 압축하는 기술입니다." },
    { q: "RAG가 파인튜닝(Fine-Tuning)보다 유리한 점은?", opts: ["무조건 더 똑똑해짐", "실시간으로 변하는 최신 사내 문서를 즉시 반영할 수 있음", "GPU 메모리가 전혀 안 듦", "프롬프트를 작성할 필요가 없음"], ans: 1, exp: "파인튜닝은 학습에 엄청난 시간과 비용이 들지만, RAG는 데이터베이스 문서를 교체하기만 하면 즉각 반영됩니다.", hint: "매일매일 내용이 바뀌는 뉴스 기사를 챗봇에게 알려주려면 어떻게 해야 할까요?" },
    { q: "인하우스(On-Premise) LLM 구축이 필요한 주된 이유는?", opts: ["속도가 제일 빨라서", "기업의 민감한 보안 데이터(기밀)를 외부 클라우드(OpenAI 등)로 내보내지 않기 위해", "무조건 공짜라서", "설치가 쉬워서"], ans: 1, exp: "삼성, 금융권 등은 내부 데이터 유출을 막기 위해 밖으로 인터넷이 연결되지 않은 내부망에 직접 오픈소스 LLM을 구축합니다.", hint: "개인정보나 회사 기밀 문서를 ChatGPT에 입력하면 불안하겠죠?" },
    { q: "LLM의 '환각(Hallucination)'을 줄이기 위한 대표적인 방법은?", opts: ["온도(Temperature)를 1.0 이상으로 올림", "RAG(검색 증강 생성)를 도입해 외부 문서를 참조하게 함", "파라미터 수를 강제로 절반으로 줄임", "가장 오래된 데이터로만 학습시킴"], ans: 1, exp: "LLM이 지어내는 것을 막기 위해, RAG를 통해 '이 문서를 바탕으로만 대답해'라고 근거를 쥐어주는 것이 가장 효과적입니다.", hint: "거짓말을 못 하게 하려면 '증거 자료'를 눈앞에 보여주고 읽게 만들면 됩니다." }
  ],
  "rag": [
    { q: "RAG(Retrieval-Augmented Generation)란?", opts: ["이미지 생성 AI 기술", "외부 지식 검색 후 LLM이 답변 생성하는 기술", "모델을 재학습시키는 기법", "자연어 번역 기술"], ans: 1, exp: "RAG는 벡터 DB에서 질문과 관련된 문서를 검색하여 LLM 컨텍스트에 주입, 사실 기반 답변을 생성합니다.", hint: "검색(Retrieval) 결과를 덧붙여서 LLM이 더 정확한 답변을 만들게 합니다." },
    { q: "벡터 데이터베이스(Vector DB)에서 저장·검색하는 것은?", opts: ["SQL 테이블 형식 데이터", "임베딩 벡터(숫자 배열)", "바이너리 파일", "JSON 문서"], ans: 1, exp: "Pinecone, Weaviate, Chroma 등 벡터 DB는 텍스트 임베딩 벡터를 저장하고 코사인 유사도로 유사 문서를 검색합니다.", hint: "단어의 의미를 담은 숫자 배열(벡터)을 다룹니다." },
    { q: "청킹(Chunking)이란?", opts: ["모델 가중치를 분할 저장", "긴 문서를 작은 조각으로 나누어 임베딩 처리", "API 요청을 배치 처리", "GPU 메모리를 분할"], ans: 1, exp: "LLM 컨텍스트 윈도우 한계와 검색 정확도를 위해 긴 문서를 적절한 크기(청크)로 나누어 각각 임베딩합니다.", hint: "긴 문서를 처리하기 좋은 작은 덩어리(청크)로 자르는 작업입니다." },
    { q: "RAG에서 'Retrieval(검색)' 단계에서 사용하는 유사도 측정 방법은?", opts: ["유클리드 거리만 사용", "코사인 유사도(Cosine Similarity)", "맨해튼 거리", "해밍 거리"], ans: 1, exp: "코사인 유사도는 두 벡터 간의 각도로 의미적 유사성을 측정합니다. 방향이 같을수록 1에 가깝습니다.", hint: "두 벡터 간의 각도를 계산하여 1에 가까울수록 비슷하다고 판단합니다." },
    { q: "RAG의 장점 중 하나는?", opts: ["모델 파라미터를 줄일 수 있음", "최신 정보를 재학습 없이 주입 가능", "추론 속도가 10배 빨라짐", "GPU 없이 실행 가능"], ans: 1, exp: "RAG는 외부 문서 DB를 업데이트하는 것만으로 LLM이 최신 정보를 답변에 반영할 수 있습니다. 재학습 불필요!", hint: "모델을 다시 학습시키는 비용과 시간이 들지 않습니다." },
    { q: "임베딩 모델의 역할은?", opts: ["텍스트를 요약", "텍스트를 고차원 숫자 벡터로 변환", "텍스트를 번역", "텍스트에서 키워드 추출"], ans: 1, exp: "OpenAI text-embedding-ada-002 등 임베딩 모델은 문장을 1536차원 벡터로 변환, 의미적 유사성을 계산 가능하게 합니다.", hint: "문장을 벡터 데이터베이스에 넣을 수 있는 형태(숫자)로 만듭니다." },
    { q: "하이브리드 검색(Hybrid Search)이란?", opts: ["여러 LLM을 동시에 사용", "키워드 검색(BM25)과 벡터 검색을 결합", "여러 DB에서 동시 쿼리", "여러 임베딩 모델 앙상블"], ans: 1, exp: "키워드 검색(정확한 단어 매칭)과 벡터 검색(의미적 유사성)을 결합하면 검색 정확도가 크게 향상됩니다.", hint: "전통적인 키워드 방식과 의미 기반의 벡터 방식을 모두 섞어 사용합니다." },
    { q: "Re-ranking이란?", opts: ["검색 결과를 알파벳순 재정렬", "초기 검색 결과를 더 정교한 모델로 다시 순위 매김", "쿼리를 다시 작성", "청크를 재생성"], ans: 1, exp: "1차 벡터 검색으로 Top-K 후보를 뽑은 후 Cross-encoder 모델로 더 정확히 순위를 재산정하는 기법입니다.", hint: "검색 결과 후보들의 순위를 더 정확한 모델을 써서 다시 매기는(재배열) 작업입니다." },
    { q: "RAG 파이프라인에서 '쿼리 확장(Query Expansion)'의 목적은?", opts: ["데이터베이스 크기 줄이기", "검색 쿼리를 다양하게 변형해 검색 범위 확대", "LLM 응답 길이 제한", "임베딩 차원 축소"], ans: 1, exp: "같은 의미의 다양한 표현으로 쿼리를 확장하면 관련 문서를 더 폭넓게 검색할 수 있습니다.", hint: "검색어를 다양한 비슷한 말로 풀어서 여러 각도로 검색해보기 위함입니다." },
    { q: "LlamaIndex와 LangChain의 공통 목적은?", opts: ["GPU 드라이버 관리", "LLM·RAG 파이프라인 구축을 돕는 프레임워크", "벡터 DB 자체 제공", "모델 학습 프레임워크"], ans: 1, exp: "두 프레임워크 모두 문서 로딩, 청킹, 임베딩, 벡터 DB 연동, LLM 호출 등 RAG 파이프라인을 쉽게 구축하도록 돕습니다.", hint: "개발자가 LLM 어플리케이션을 쉽게 만들 수 있도록 도와주는 라이브러리들입니다." },
    { q: "문서 파서(Document Parser)가 RAG에서 하는 역할은?", opts: ["LLM을 파인튜닝함", "PDF, Word 등의 비정형 문서를 읽어내어 텍스트로 추출함", "검색 순위를 조정함", "UI를 생성함"], ans: 1, exp: "RAG의 첫 단계는 다양한 포맷의 사내 문서를 텍스트 데이터로 변환(파싱)하는 것입니다.", hint: "이미지나 PDF 속에 갇혀있는 글자들을 텍스트로 뽑아내는 작업입니다." },
    { q: "청크 오버랩(Chunk Overlap)을 설정하는 이유는?", opts: ["메모리 사용량을 줄이려고", "문서를 자를 때 문맥이 끊어지는 것을 방지하기 위해 앞뒤 청크를 살짝 겹치게 자름", "문서 보안을 위해", "LLM 답변 길이를 늘리기 위해"], ans: 1, exp: "청크를 무 자르듯 자르면 중간에 의미가 단절되므로, 10~20% 정도를 겹쳐서 자릅니다(Overlap).", hint: "종이를 가위로 자를 때 글씨가 반토막 나지 않게 여유를 두고 자르는 것과 같습니다." },
    { q: "BM25(Best Matching 25)란 주로 어떤 검색에 쓰이나요?", opts: ["의미 기반 벡터 검색", "키워드 빈도수 기반의 전통적 형태소 검색", "이미지 색상 검색", "오디오 음성 검색"], ans: 1, exp: "BM25는 TF-IDF를 개선한 알고리즘으로, 단어가 문서에 얼마나 자주 등장하는지(정확도)를 평가하는 키워드 검색기법입니다.", hint: "우리가 예전부터 쓰던 구글이나 네이버의 전통적인 단어 매칭 검색 방식입니다." },
    { q: "지식 그래프(Knowledge Graph) RAG (GraphRAG)의 장점은?", opts: ["검색 속도가 수백 배 빠름", "엔티티(개체) 간의 복잡한 관계를 그래프 구조로 표현하여 다차원적 추론이 가능함", "GPU 메모리를 전혀 쓰지 않음", "임베딩 모델이 필요 없음"], ans: 1, exp: "GraphRAG는 단순 텍스트 검색을 넘어 'A는 B의 자회사이다' 같은 관계도를 활용해 복잡한 질문에 강합니다.", hint: "마인드맵처럼 정보들이 선으로 얽혀있는 구조를 활용하는 방식입니다." },
    { q: "크로스 인코더(Cross-Encoder) 모델이 바이 인코더(Bi-Encoder)보다 느린 이유는?", opts: ["서버 통신을 2번 해서", "두 텍스트를 따로 임베딩하지 않고, 동시에 모델에 넣어 깊은 연관성을 연산하므로 연산량이 매우 많음", "파이썬이 아니라 C++로 짜여 있어서", "오픈소스가 아니어서"], ans: 1, exp: "Bi-Encoder(일반 벡터검색)는 미리 임베딩해두고 비교만 하지만, Cross-Encoder(Re-ranker용)는 두 문장을 같이 넣고 통째로 추론합니다.", hint: "두 사람을 따로 보고 평가하는 것보다, 두 사람을 한 방에 가둬두고 대화시키는 게 더 오래 걸리는 이치입니다." },
    { q: "Self-RAG (셀프 래그)란 어떤 기법인가요?", opts: ["혼자서 공부하는 AI", "LLM 스스로 검색이 필요한지, 검색 결과가 유용한지, 자신의 답변이 맞는지를 스스로 평가하며 답변을 생성", "서버가 스스로 꺼지는 기법", "자동으로 RAG 코드를 짜주는 툴"], ans: 1, exp: "Self-RAG는 모델이 '검색을 할까 말까?', '이 검색결과 쓸모있나?'를 스스로 판단하는 발전된 형태의 RAG입니다.", hint: "이름 그대로 AI가 '스스로' RAG 과정을 통제하고 평가하는 방식입니다." },
    { q: "메타데이터 필터링(Metadata Filtering)이 필요한 경우는 언제인가요?", opts: ["텍스트를 벡터로 바꿀 때", "'2023년에 작성된 문서 중에서만 검색해줘' 처럼 특정 조건으로 검색 범위를 좁힐 때", "검색 결과를 무작위로 섞을 때", "번역을 할 때"], ans: 1, exp: "벡터 DB에서 코사인 유사도만 보면 엉뚱한 문서를 가져올 수 있으므로, 날짜, 작성자, 부서 등의 메타데이터로 1차 필터링을 걸면 정확도가 올라갑니다.", hint: "쇼핑몰에서 '가격순', '최신순'으로 체크박스 필터를 거는 것과 똑같습니다." },
    { q: "콘텍스트 주입(Context Injection) 시 주의할 점은?", opts: ["무조건 많은 문서를 넣는 게 좋다", "LLM의 컨텍스트 윈도우 한계를 넘지 않아야 하며, 너무 많으면 오히려 정답을 못 찾는 현상(Lost in the middle)이 발생함", "반드시 영어로만 주입해야 한다", "HTML 태그를 섞어야 한다"], ans: 1, exp: "참고 문서를 너무 길게 주면 LLM이 중간에 있는 내용을 잊어버리거나 헷갈리는 'Lost in the middle' 현상이 생깁니다.", hint: "시험 범위가 너무 많으면 학생이 오히려 더 헷갈려하는 현상과 비슷합니다." },
    { q: "RAG 시스템 성능 평가 지표인 RAGAS(RAG Assessment)에서 평가하는 항목이 아닌 것은?", opts: ["Faithfulness (답변이 검색 문서를 벗어나지 않았는가?)", "Answer Relevance (답변이 질문에 적절한가?)", "Context Precision (검색된 문서가 정말 연관성 있는가?)", "GPU Utilization (GPU를 얼마나 썼는가?)"], ans: 3, exp: "RAGAS는 시스템 측면이 아니라 생성된 텍스트와 검색 품질 등 RAG 자체의 결과물을 평가하는 프레임워크입니다.", hint: "RAG가 '답변을 잘했는지' 평가하는 데 하드웨어(기계) 상태는 중요하지 않습니다." },
    { q: "RAG 도입을 위해 가장 먼저 고려해야 할 사항은?", opts: ["가장 비싼 LLM 구매", "질 좋은 내부 문서(Data)의 확보와 전처리(정제)", "서버 랙 구매", "UI 디자인 확정"], ans: 1, exp: "Garbage In, Garbage Out. RAG의 성능은 LLM보다도 주입되는 바탕 문서(DB)의 품질과 정제 상태에 90% 이상 좌우됩니다.", hint: "요리(AI)를 잘하려면 먼저 신선한 재료(데이터)가 있어야 합니다." }
  ]
};

// =====================================================
// 타입 B: 가상 터미널 데이터
// =====================================================
const TERMINAL_DATA = {
  "linux": {
    title: "bash — Linux 가상 터미널",
    prompt: "user@linux:~$ ",
    welcomeMsg: "Linux 가상 터미널에 오신 걸 환영합니다!\n명령어를 입력하고 Enter를 누르세요.\n",
    missions: [
      { desc: "현재 디렉토리 경로를 출력하는 명령어를 입력하세요.", hint: "<code>pwd</code> 명령어는 'print working directory'의 약자입니다.", answer: "pwd", output: "/home/user", successMsg: "✅ 현재 경로는 /home/user 입니다!" },
      { desc: "현재 디렉토리의 파일/폴더 목록을 보는 명령어를 입력하세요.", hint: "<code>ls</code> 명령어는 'list'의 약자입니다.", answer: "ls", output: "Desktop  Documents  Downloads  Pictures  projects", successMsg: "✅ 목록 조회 성공!" },
      { desc: "'projects'라는 폴더를 생성하는 명령어를 입력하세요.", hint: "<code>mkdir 폴더명</code> 명령어는 'make directory'입니다.", answer: "mkdir projects", output: "", successMsg: "✅ projects 폴더가 생성되었습니다!" },
      { desc: "'projects' 폴더로 이동하는 명령어를 입력하세요.", hint: "<code>cd 폴더명</code> 명령어는 'change directory'입니다.", answer: "cd projects", output: "user@linux:~/projects$", successMsg: "✅ projects 폴더로 이동했습니다!" },
      { desc: "'hello.txt' 파일을 생성하는 명령어를 입력하세요.", hint: "<code>touch 파일명</code>은 빈 파일을 만듭니다.", answer: "touch hello.txt", output: "", successMsg: "✅ hello.txt 파일이 생성되었습니다!" },
      { desc: "hello.txt 파일에 'Hello Linux!'를 기록하는 명령어를 입력하세요.", hint: "<code>echo '내용' > 파일명</code> 형식을 사용하세요.", answer: "echo 'Hello Linux!' > hello.txt", output: "", successMsg: "✅ 파일에 내용이 저장되었습니다!" },
      { desc: "hello.txt 파일의 내용을 출력하는 명령어를 입력하세요.", hint: "<code>cat 파일명</code>은 파일 내용을 출력합니다.", answer: "cat hello.txt", output: "Hello Linux!", successMsg: "✅ 파일 내용: Hello Linux!" },
      { desc: "hello.txt 파일을 삭제하는 명령어를 입력하세요.", hint: "<code>rm 파일명</code>은 파일을 삭제합니다. (주의: 복구 불가!)", answer: "rm hello.txt", output: "", successMsg: "✅ hello.txt 파일이 삭제되었습니다!" }
    ]
  },
  "git": {
    title: "bash — Git 가상 터미널",
    prompt: "git-repo$ ",
    welcomeMsg: "Git 가상 터미널입니다. Git 명령어를 연습해 보세요!\n",
    missions: [
      { desc: "현재 폴더를 Git 저장소로 초기화하는 명령어를 입력하세요.", hint: "<code>git init</code>은 새 Git 저장소를 생성합니다.", answer: "git init", output: "Initialized empty Git repository in /home/user/my-project/.git/", successMsg: "✅ Git 저장소가 초기화되었습니다!" },
      { desc: "Git 저장소의 현재 상태를 확인하는 명령어를 입력하세요.", hint: "<code>git status</code>는 변경 사항을 보여줍니다.", answer: "git status", output: "On branch main\nnothing to commit, working tree clean", successMsg: "✅ 저장소 상태 확인 완료!" },
      { desc: "모든 변경 파일을 스테이징 영역에 추가하는 명령어를 입력하세요.", hint: "<code>git add .</code>은 모든 변경 파일을 추가합니다.", answer: "git add .", output: "", successMsg: "✅ 모든 파일이 스테이징 영역에 추가되었습니다!" },
      { desc: "'first commit' 메시지로 커밋하는 명령어를 입력하세요.", hint: "<code>git commit -m '메시지'</code> 형식을 사용하세요.", answer: "git commit -m 'first commit'", output: "[main (root-commit) a1b2c3d] first commit\n 1 file changed, 10 insertions(+)", successMsg: "✅ 커밋 완료! 히스토리가 저장되었습니다." },
      { desc: "커밋 히스토리를 한 줄씩 간략하게 보는 명령어를 입력하세요.", hint: "<code>git log --oneline</code>을 사용해 보세요.", answer: "git log --oneline", output: "a1b2c3d (HEAD -> main) first commit", successMsg: "✅ 커밋 히스토리 조회 성공!" },
      { desc: "'feature' 라는 새 브랜치를 생성하고 이동하는 명령어를 입력하세요.", hint: "<code>git checkout -b 브랜치명</code>을 사용합니다.", answer: "git checkout -b feature", output: "Switched to a new branch 'feature'", successMsg: "✅ feature 브랜치로 이동했습니다!" },
      { desc: "현재 브랜치 목록을 확인하는 명령어를 입력하세요.", hint: "<code>git branch</code>로 브랜치 목록을 조회합니다.", answer: "git branch", output: "* feature\n  main", successMsg: "✅ 현재 브랜치: feature, main" },
      { desc: "원격 저장소의 최신 변경사항을 가져오는 명령어를 입력하세요.", hint: "<code>git pull</code>은 원격의 변경사항을 병합합니다.", answer: "git pull", output: "Already up to date.", successMsg: "✅ 원격 저장소와 동기화되었습니다!" }
    ]
  },
  "docker": {
    title: "bash — Docker 가상 터미널",
    prompt: "docker-env$ ",
    welcomeMsg: "Docker 가상 환경입니다. Docker 명령어를 연습해 보세요!\n",
    missions: [
      { desc: "Docker 버전을 확인하는 명령어를 입력하세요.", hint: "<code>docker --version</code> 또는 <code>docker version</code>을 사용합니다.", answer: "docker --version", output: "Docker version 24.0.5, build ced0996", successMsg: "✅ Docker 24.0.5가 설치되어 있습니다!" },
      { desc: "로컬에 있는 Docker 이미지 목록을 보는 명령어를 입력하세요.", hint: "<code>docker images</code> 또는 <code>docker image ls</code>를 사용합니다.", answer: "docker images", output: "REPOSITORY   TAG       IMAGE ID       CREATED       SIZE\nnginx        latest    a6bd71f48f68   2 weeks ago   187MB", successMsg: "✅ 이미지 목록 조회 완료!" },
      { desc: "nginx 이미지를 Docker Hub에서 다운로드하는 명령어를 입력하세요.", hint: "<code>docker pull 이미지명</code>을 사용합니다.", answer: "docker pull nginx", output: "latest: Pulling from library/nginx\nDigest: sha256:abc123...\nStatus: Image is up to date for nginx:latest", successMsg: "✅ nginx 이미지 다운로드 완료!" },
      { desc: "nginx 컨테이너를 백그라운드에서 80포트로 실행하는 명령어를 입력하세요.", hint: "<code>docker run -d -p 80:80 nginx</code> 형식입니다.", answer: "docker run -d -p 80:80 nginx", output: "c8f4a1b2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9", successMsg: "✅ nginx 컨테이너가 백그라운드에서 실행 중입니다!" },
      { desc: "실행 중인 컨테이너 목록을 보는 명령어를 입력하세요.", hint: "<code>docker ps</code>는 실행 중인 컨테이너를 보여줍니다.", answer: "docker ps", output: "CONTAINER ID   IMAGE   COMMAND   CREATED       STATUS       PORTS\nc8f4a1b2d3e4   nginx   ...       2 secs ago    Up 2 secs    0.0.0.0:80->80/tcp", successMsg: "✅ nginx 컨테이너가 실행 중입니다!" },
      { desc: "컨테이너를 중지하는 명령어를 입력하세요 (ID: c8f4).", hint: "<code>docker stop 컨테이너ID</code>를 사용합니다.", answer: "docker stop c8f4", output: "c8f4", successMsg: "✅ 컨테이너가 중지되었습니다!" },
      { desc: "중지된 컨테이너를 삭제하는 명령어를 입력하세요 (ID: c8f4).", hint: "<code>docker rm 컨테이너ID</code>를 사용합니다.", answer: "docker rm c8f4", output: "c8f4", successMsg: "✅ 컨테이너가 삭제되었습니다!" },
      { desc: "현재 디렉토리의 Dockerfile로 이미지를 빌드하는 명령어를 입력하세요 (이름: myapp).", hint: "<code>docker build -t 이미지명 .</code> 형식입니다.", answer: "docker build -t myapp .", output: "Step 1/5 : FROM node:18\n...\nSuccessfully built a1b2c3d4e5f6\nSuccessfully tagged myapp:latest", successMsg: "✅ myapp 이미지 빌드 완료!" }
    ]
  },
  "kubernetes": {
    title: "bash — Kubernetes 가상 클러스터",
    prompt: "k8s-cluster$ ",
    welcomeMsg: "Kubernetes 가상 클러스터입니다. kubectl 명령어를 연습해 보세요!\n",
    missions: [
      { desc: "Kubernetes 클러스터의 노드 목록을 확인하는 명령어를 입력하세요.", hint: "<code>kubectl get nodes</code>를 사용합니다.", answer: "kubectl get nodes", output: "NAME        STATUS   ROLES           AGE   VERSION\nmaster      Ready    control-plane   7d    v1.28.0\nworker-1    Ready    <none>          7d    v1.28.0\nworker-2    Ready    <none>          7d    v1.28.0", successMsg: "✅ 클러스터에 3개 노드가 준비되어 있습니다!" },
      { desc: "모든 네임스페이스의 Pod 목록을 보는 명령어를 입력하세요.", hint: "<code>kubectl get pods -A</code> 또는 <code>--all-namespaces</code>를 사용합니다.", answer: "kubectl get pods -A", output: "NAMESPACE     NAME                    READY   STATUS    RESTARTS\nkube-system   coredns-xxx-abc         1/1     Running   0\ndefault       nginx-xxx-def           1/1     Running   0", successMsg: "✅ 전체 네임스페이스 Pod 조회 완료!" },
      { desc: "nginx 이미지로 'web' Pod를 생성하는 명령어를 입력하세요.", hint: "<code>kubectl run web --image=nginx</code>를 사용합니다.", answer: "kubectl run web --image=nginx", output: "pod/web created", successMsg: "✅ web Pod가 생성되었습니다!" },
      { desc: "현재 네임스페이스의 Pod 목록을 보는 명령어를 입력하세요.", hint: "<code>kubectl get pods</code>를 사용합니다.", answer: "kubectl get pods", output: "NAME    READY   STATUS    RESTARTS   AGE\nweb     1/1     Running   0          30s", successMsg: "✅ web Pod가 Running 상태입니다!" },
      { desc: "'web' Pod의 상세 정보를 보는 명령어를 입력하세요.", hint: "<code>kubectl describe pod Pod명</code>을 사용합니다.", answer: "kubectl describe pod web", output: "Name:         web\nNamespace:    default\nNode:         worker-1\nStatus:       Running\nIP:           10.244.1.5", successMsg: "✅ web Pod 상세 정보를 확인했습니다!" },
      { desc: "'web' Pod의 로그를 확인하는 명령어를 입력하세요.", hint: "<code>kubectl logs Pod명</code>을 사용합니다.", answer: "kubectl logs web", output: "2024/01/01 00:00:01 [notice] nginx started\n/docker-entrypoint.sh: Configuration complete", successMsg: "✅ Pod 로그 조회 성공!" },
      { desc: "'web' Pod를 삭제하는 명령어를 입력하세요.", hint: "<code>kubectl delete pod Pod명</code>을 사용합니다.", answer: "kubectl delete pod web", output: "pod 'web' deleted", successMsg: "✅ web Pod가 삭제되었습니다!" },
      { desc: "현재 설정된 컨텍스트(클러스터)를 확인하는 명령어를 입력하세요.", hint: "<code>kubectl config current-context</code>를 사용합니다.", answer: "kubectl config current-context", output: "docker-desktop", successMsg: "✅ 현재 컨텍스트: docker-desktop" }
    ]
  },
  "cicd": {
    title: "bash — CI/CD 가상 파이프라인",
    prompt: "pipeline$ ",
    welcomeMsg: "CI/CD 가상 터미널입니다. 파이프라인 명령어를 연습해 보세요!\n",
    missions: [
      { desc: "GitHub Actions 워크플로우 디렉토리를 생성하는 명령어를 입력하세요.", hint: "<code>mkdir -p .github/workflows</code>를 사용합니다.", answer: "mkdir -p .github/workflows", output: "", successMsg: "✅ .github/workflows 디렉토리가 생성되었습니다!" },
      { desc: "Node.js 프로젝트의 의존성을 설치하는 명령어를 입력하세요.", hint: "<code>npm install</code> 또는 <code>npm ci</code>를 사용합니다.", answer: "npm install", output: "added 847 packages in 12s\n\n847 packages are up to date.", successMsg: "✅ 의존성 설치 완료!" },
      { desc: "프로젝트의 테스트를 실행하는 명령어를 입력하세요.", hint: "<code>npm test</code>를 사용합니다.", answer: "npm test", output: "PASS src/app.test.js\n  ✓ renders correctly (45ms)\n\nTest Suites: 1 passed, 1 total\nTests:       3 passed, 3 total", successMsg: "✅ 모든 테스트 통과!" },
      { desc: "Docker 이미지를 빌드하는 명령어를 입력하세요 (이름: myapp, 태그: v1.0).", hint: "<code>docker build -t myapp:v1.0 .</code>을 사용합니다.", answer: "docker build -t myapp:v1.0 .", output: "Successfully built a1b2c3\nSuccessfully tagged myapp:v1.0", successMsg: "✅ myapp:v1.0 이미지 빌드 완료!" },
      { desc: "Docker Hub에 이미지를 푸시하는 명령어를 입력하세요 (이름: myapp:v1.0).", hint: "<code>docker push 이미지명</code>을 사용합니다.", answer: "docker push myapp:v1.0", output: "The push refers to repository [docker.io/myapp]\nv1.0: digest: sha256:abc123... size: 1234", successMsg: "✅ 이미지 푸시 완료! 배포 준비 완료." }
    ]
  }
};

// --- 1. Massive Subject Database (Every Single Chapter has a Try-It-Yourself Code Card!) ---
const TEXTBOOK = [

  // ==================== [ 0. 학습 홈 (대시보드) ] ====================
  {
    courseId: "home",
    courseTitle: "학습 홈",
    chapters: [
      {
        id: "dashboard",
        title: "종합 대시보드",
        theoryHTML: `
          <div class="dashboard-container">
            <div class="dashboard-banner">
              <h1><i class="fa-solid fa-compass"></i> 초보 개발자의 학습 대시보드</h1>
              <p>기초 문법부터 웹 프론트엔드, 서버 백엔드, 데이터베이스, AI 모델 실습까지 40대 IT 핵심 과목을 로드맵에 따라 차근차근 공부할 수 있는 종합 아카데미입니다. 아래 학습 경로를 선택해 보세요!</p>
            </div>
            
            <div class="dashboard-section">
              <h3 class="dashboard-section-title"><i class="fa-solid fa-route"></i> 추천 맞춤형 로드맵 (클릭 시 이동)</h3>
              <div class="roadmap-grid">
                <div class="roadmap-lane">
                  <div class="roadmap-lane-header"><i class="fa-solid fa-laptop-code"></i> ① 웹 프론트엔드 퍼블리셔 코스</div>
                  <div class="roadmap-flow">
                    <div class="roadmap-node" onclick="switchCourseById('html')">HTML</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('css')">CSS</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('js')">JS</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('typescript')">TS</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('react')">React</div>
                  </div>
                </div>
                
                <div class="roadmap-lane">
                  <div class="roadmap-lane-header"><i class="fa-solid fa-gears"></i> ② 서버 백엔드 입문 코스</div>
                  <div class="roadmap-flow">
                    <div class="roadmap-node" onclick="switchCourseById('python')">Python</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('sql')">SQL</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('nodejs')">Node.js</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('springboot')">Spring Boot</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('git')">Git</div>
                  </div>
                </div>

                <div class="roadmap-lane">
                  <div class="roadmap-lane-header"><i class="fa-solid fa-brain"></i> ③ 인공지능(AI) & 빅데이터 엔지니어 코스</div>
                  <div class="roadmap-flow">
                    <div class="roadmap-node" onclick="switchCourseById('sql')">SQL</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('python')">Python</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('ai-basic')">AI 기초</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('llm')">LLM 교육</div>
                    <div class="roadmap-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                    <div class="roadmap-node" onclick="switchCourseById('rag')">RAG 교육</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="dashboard-section">
              <h3 class="dashboard-section-title"><i class="fa-solid fa-cubes"></i> 분야별 학습 카테고리 전체보기</h3>
              <div class="cat-grid" id="dashboard-cat-grid">
                <!-- JS가 카테고리 목록을 동적으로 그립니다. -->
              </div>
            </div>
          </div>
        `
      }
    ]
  },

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
      },
      {
        id: "html-semantic",
        title: "HTML 시맨틱 태그",
        theoryHTML: `
          <h1>HTML5 시맨틱(Semantic) 태그와 레이아웃</h1>
          <p>시맨틱 태그는 브라우저와 개발자 모두에게 **'의미'**를 명확히 전달하는 태그입니다. 단순히 구역을 나누는 <code>&lt;div&gt;</code>와 달리, 콘텐츠의 논리적 구조를 직관적으로 나타내 줍니다.</p>
          <ul>
            <li><code>&lt;header&gt;</code>: 웹페이지나 섹션의 머리말 (로고, 내비게이션 바 등)</li>
            <li><code>&lt;nav&gt;</code>: 링크들을 모아둔 메뉴/내비게이션 영역</li>
            <li><code>&lt;main&gt;</code>: 웹페이지에서 딱 하나만 들어가는 가장 핵심적인 본문 콘텐츠</li>
            <li><code>&lt;section&gt;</code>: 논리적으로 연관된 주제별 구역</li>
            <li><code>&lt;article&gt;</code>: 뉴스 기사나 포스팅처럼 독립적으로 배포/재사용 가능한 콘텐츠</li>
            <li><code>&lt;footer&gt;</code>: 저작권 정보, 연락처 등 웹페이지 바닥 영역</li>
          </ul>

          <div class="example-card">
            <div class="example-title">시맨틱 웹 구조 설계 실습</div>
            <div class="example-body"><pre><code>&lt;header style="background: #333; color: white; padding: 10px;"&gt;
  &lt;h3&gt;나의 시맨틱 블로그&lt;/h3&gt;
&lt;/header&gt;
&lt;main style="padding: 15px;"&gt;
  &lt;article&gt;
    &lt;h2&gt;첫 번째 학습 포스팅&lt;/h2&gt;
    &lt;p&gt;시맨틱 태그를 활용해 레이아웃을 작성해 보았습니다.&lt;/p&gt;
  &lt;/article&gt;
&lt;/main&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "html-form",
        title: "HTML 폼과 입력 양식",
        theoryHTML: `
          <h1>HTML Form을 활용한 데이터 수집</h1>
          <p>사용자로부터 글자 입력, 체크박스 선택, 파일 전송 등의 행위를 받아 서버로 전송할 때는 **폼(Form) 요소**를 사용합니다.</p>
          <ul>
            <li><code>&lt;form&gt;</code>: 입력 양식들을 하나로 묶어 서버 전송 경로를 설정하는 컨테이너</li>
            <li><code>&lt;input&gt;</code>: 가장 다재다능한 입력 창. <code>type</code> 속성 값(text, password, checkbox, radio, submit 등)에 따라 외형과 기능이 달라집니다.</li>
            <li><code>&lt;textarea&gt;</code>: 긴 장문의 문장을 적을 때 사용하는 멀티라인 입력 창</li>
            <li><code>&lt;button&gt;</code>: 클릭 액션을 유도하거나 폼 전송을 지시하는 단추</li>
          </ul>

          <div class="example-card">
            <div class="example-title">사용자 회원가입 폼 실습</div>
            <div class="example-body"><pre><code>&lt;form onsubmit="alert('가입 양식이 전송되었습니다!'); return false;"&gt;
  &lt;label&gt;아이디 입력: &lt;/label&gt;
  &lt;input type="text" placeholder="아이디를 적으세요" required&gt;
  &lt;br&gt;&lt;br&gt;
  &lt;label&gt;비밀번호: &lt;/label&gt;
  &lt;input type="password" required&gt;
  &lt;br&gt;&lt;br&gt;
  &lt;button type="submit"&gt;회원가입 요청&lt;/button&gt;
&lt;/form&gt;</code></pre></div>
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
      },
      {
        id: "css-borders",
        title: "CSS 테두리와 입체 효과",
        theoryHTML: `
          <h1>테두리 및 박스 그림자 효과</h1>
          <p>요소의 테두리 두께, 스타일, 색상을 조절하고 모서리를 둥글게 깎거나 그림자 효과를 입혀서 버튼 및 카드 컴포넌트에 입체감을 부여합니다.</p>
          <ul>
            <li><code>border</code>: 테두리의 두께, 종류(solid, dashed 등), 색상을 지정합니다.</li>
            <li><code>border-radius</code>: 모서리의 둥글기 정도를 px 또는 % 단위로 설정합니다.</li>
            <li><code>box-shadow</code>: 박스 외부에 부드러운 그림자를 생성하여 둥둥 떠 있는 듯한 세련된 모던 카드 UI를 만듭니다.</li>
          </ul>

          <div class="example-card">
            <div class="example-title">세련된 카드 보더 디자인 실습</div>
            <div class="example-body"><pre><code>&lt;style&gt;
  .shadow-card {
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    padding: 20px;
    text-align: center;
    background: white;
  }
&lt;/style&gt;
&lt;div class="shadow-card"&gt;
  &lt;h3&gt;입체 카드 디자인&lt;/h3&gt;
  &lt;p&gt;border-radius와 box-shadow 효과를 경험해 보세요.&lt;/p&gt;
&lt;/div&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "css-flexbox",
        title: "CSS Flexbox 레이아웃",
        theoryHTML: `
          <h1>CSS Flexbox 1차원 정렬</h1>
          <p>가장 강력하고 널리 쓰이는 정렬 방식입니다. 부모 상자를 **Flex Container**로 지정하면, 자식 요소들을 가로 또는 세로축 기준으로 자유자재로 정렬할 수 있습니다.</p>
          <ul>
            <li><code>display: flex</code>: 부모 요소를 Flexbox 가동 대상으로 지정합니다.</li>
            <li><code>flex-direction</code>: 정렬 방향을 지정합니다 (row: 가로, column: 세로).</li>
            <li><code>justify-content</code>: 메인 진행 축 기준 정렬을 관리합니다 (center, space-between, space-around 등).</li>
            <li><code>align-items</code>: 진행 축의 수직 축 기준 정렬을 처리합니다 (center, flex-start, flex-end 등).</li>
          </ul>

          <div class="example-card">
            <div class="example-title">Flex 가로 정렬 연습</div>
            <div class="example-body"><pre><code>&lt;style&gt;
  .flex-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #f1f5f9;
    padding: 10px;
  }
  .item {
    background: #04AA6D;
    color: white;
    padding: 15px;
    border-radius: 4px;
  }
&lt;/style&gt;
&lt;div class="flex-container"&gt;
  &lt;div class="item"&gt;좌측 메뉴&lt;/div&gt;
  &lt;div class="item"&gt;중앙 상세&lt;/div&gt;
  &lt;div class="item"&gt;우측 정보&lt;/div&gt;
&lt;/div&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "css-mediaquery",
        title: "CSS 반응형 미디어쿼리",
        theoryHTML: `
          <h1>미디어 쿼리(Media Query)를 이용한 반응형 웹</h1>
          <p>스마트폰, 태블릿, PC 등 다양한 화면 크기를 지닌 기기에 대응하기 위한 핵심 기술입니다. 미디어 쿼리를 사용하면 특정 해상도 크기 이하/이상일 때 스타일을 다르게 조작할 수 있습니다.</p>
          <p>문법 형식: <code>@media (max-width: 768px) { ... }</code> (화면 넓이가 768px 이하일 때 내부 스타일 적용)</p>

          <div class="example-card">
            <div class="example-title">모바일 해상도 적응 실습</div>
            <div class="example-body"><pre><code>&lt;style&gt;
  .responsive-box {
    background-color: lightgreen;
    padding: 20px;
    text-align: center;
  }
  @media (max-width: 600px) {
    .responsive-box {
      background-color: lightcoral;
      font-size: 14px;
    }
  }
&lt;/style&gt;
&lt;div class="responsive-box"&gt;
  화면 폭이 600px보다 크면 초록색, 그 이하로 좁아지면 빨간색으로 바뀝니다!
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
            <div class="example-title">let/const 선언 실습</div>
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
        id: "js-types-operators",
        title: "JS 자료형과 연산자",
        theoryHTML: `
          <h1>JavaScript 데이터 자료형과 기본 연산</h1>
          <p>컴퓨터가 처리할 수 있는 값의 유형(자료형)과 이 값들을 계산하고 조합하는 연산자를 공부합니다.</p>
          <ul>
            <li>자료형: <code>Number</code>(숫자), <code>String</code>(문자열), <code>Boolean</code>(true/false), <code>Array</code>(배열), <code>Object</code>(객체)</li>
            <li>대입 연산자: <code>=</code>, 사칙 연산자: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>(나머지)</li>
            <li>비교 연산자: <code>===</code>(같음), <code>!==</code>(다름), <code>&gt;</code>, <code>&lt;</code></li>
          </ul>

          <div class="example-card">
            <div class="example-title">사칙연산 및 문자열 결합 실습</div>
            <div class="example-body"><pre><code>const name = "김철수";
const kor = 90;
const eng = 85;
const avg = (kor + eng) / 2;

console.log(name + " 학생의 평균 점수: " + avg + "점");</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'script.js')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "js-conditionals",
        title: "JS 조건문 (if/else)",
        theoryHTML: `
          <h1>조건문 (if / else if / else)으로 흐름 분기</h1>
          <p>특정 조건식의 결과가 <code>true</code>인지 <code>false</code>인지에 따라 서로 다른 실행 흐름을 제어합니다.</p>

          <div class="example-card">
            <div class="example-title">성적 등급 판별 실습</div>
            <div class="example-body"><pre><code>const score = 85;

if (score >= 90) {
    console.log("A 등급입니다.");
} else if (score >= 80) {
    console.log("B 등급입니다.");
} else {
    console.log("C 등급입니다.");
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'script.js')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "js-loops",
        title: "JS 반복문 (for/while)",
        theoryHTML: `
          <h1>반복문 (for, while)</h1>
          <p>특정 조건이 충족될 때까지 동일한 코드 실행 카드를 정해진 횟수만큼 반복 수행합니다.</p>
          <p>대표 문법: <code>for (초기식; 조건식; 증감식) { ... }</code></p>

          <div class="example-card">
            <div class="example-title">1부터 5까지 반복 출력 실습</div>
            <div class="example-body"><pre><code>for (let i = 1; i <= 5; i++) {
    console.log("반복 횟수: " + i);
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'script.js')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "js-functions",
        title: "JS 함수 정의와 호출",
        theoryHTML: `
          <h1>자바스크립트 함수(Function)</h1>
          <p>반복되는 공통 코드 블록을 모듈화하여, 언제든 필요할 때 매개변수(Arguments)를 넣어 호출하고 반환값(Return)을 돌려받도록 가공합니다.</p>

          <div class="example-card">
            <div class="example-title">함수 정의 및 실행 실습</div>
            <div class="example-body"><pre><code>function multiply(a, b) {
    return a * b;
}

const result = multiply(10, 5);
console.log("곱셈 결과: " + result);</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'script.js')">직접 해보기 »</button>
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
      },
      {
        id: "ts-interfaces",
        title: "TS 인터페이스와 커스텀 타입",
        theoryHTML: `
          <h1>TS Interface를 이용한 객체 구조 정의</h1>
          <p>복잡한 객체 데이터의 스키마를 사전에 명문화하여 자동 완성 및 개발 에러 방지 역할을 극대화합니다.</p>
          <ul>
            <li><code>interface User { name: string; age: number; }</code></li>
            <li>선택적 필드는 프로퍼티명 뒤에 물음표(<code>?</code>)를 붙입니다.</li>
          </ul>

          <div class="example-card">
            <div class="example-title">Interface 타입 매핑 실습</div>
            <div class="example-body"><pre><code>interface Student {
    name: string;
    grade: number;
    phone?: string;
}

const std: Student = {
    name: "이지민",
    grade: 3
};
console.log(std.name + " 학생은 " + std.grade + "학년입니다.");</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'index.ts')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "ts-functions",
        title: "TS 함수 타입 지정",
        theoryHTML: `
          <h1>TS 함수 시그니처 및 매개변수 타입</h1>
          <p>함수의 입력값(인자)과 출력값(반환값)에 정확한 타입을 강제하여, 안전한 연산을 보장합니다.</p>

          <div class="example-card">
            <div class="example-title">함수 반환 타입 지정 실습</div>
            <div class="example-body"><pre><code>function greet(name: string): string {
    return "안녕하세요, " + name + "님!";
}

const welcomeMsg: string = greet("최주원");
console.log(welcomeMsg);</code></pre></div>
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
      },
      {
        id: "react-components",
        title: "React 컴포넌트와 Props",
        theoryHTML: `
          <h1>React Components & Props</h1>
          <p>UI를 독립적이고 재사용 가능한 조각(Component)으로 나누고, 부모 컴포넌트가 자식 컴포넌트에게 데이터를 전달할 때는 **Props(속성)**를 사용합니다.</p>

          <div class="example-card">
            <div class="example-title">Props 전달 및 렌더링 실습</div>
            <div class="example-body"><pre><code>function Greeting(props) {
  return &lt;h3&gt;환영합니다, {props.userName}님!&lt;/h3&gt;;
}

function App() {
  return &lt;Greeting userName="박민서" /&gt;;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'App.jsx')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "react-usestate",
        title: "React useState 상태 관리",
        theoryHTML: `
          <h1>useState 훅(Hook)을 통한 반응형 상태 제어</h1>
          <p>컴포넌트 내부에서 동적으로 변경되는 데이터를 다룰 때는 **State(상태)**를 사용해야 하며, 값이 변경될 때마다 화면이 자동 리렌더링됩니다.</p>
          <p>문법: <code>const [value, setValue] = useState(초기값);</code></p>

          <div class="example-card">
            <div class="example-title">카운터 증감 상태 조작 실습</div>
            <div class="example-body"><pre><code>import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    &lt;div&gt;
      &lt;p&gt;현재 카운트: {count}&lt;/p&gt;
      &lt;button onClick={() => setCount(count + 1)}&gt;증가&lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'App.jsx')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "react-useeffect",
        title: "React useEffect 라이프사이클",
        theoryHTML: `
          <h1>useEffect를 활용한 부수 효과(Side Effect) 제어</h1>
          <p>컴포넌트가 처음 화면에 나타날 때(Mount), 사라질 때(Unmount), 또는 특정 상태가 바뀔 때 실행할 비동기 처리나 API 통신 연동을 정의합니다.</p>

          <div class="example-card">
            <div class="example-title">useEffect 초기 마운트 로그 실습</div>
            <div class="example-body"><pre><code>import React, { useEffect } from 'react';

function App() {
  useEffect(() => {
    console.log("리액트 컴포넌트 마운트 완료!");
  }, []);
  
  return &lt;p&gt;로그창을 확인해 보세요.&lt;/p&gt;;
}</code></pre></div>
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
        title: "Vue.js 반응형 기초",
        theoryHTML: `
          <h1>Vue.js 프론트엔드 프레임워크</h1>
          <p>HTML 마크업 문법에 특수 속성을 가미하여, 자바스크립트 변수 데이터가 바뀔 때 화면이 유기적으로 자동 업데이트되도록 돕는 대표적인 경량 라이브러리 프레임워크입니다.</p>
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
      },
      {
        id: "vue-directives",
        title: "Vue 디렉티브 v-model",
        theoryHTML: `
          <h1>양방향 데이터 바인딩</h1>
          <p>HTML <code>&lt;input&gt;</code> 요소와 Vue 인스턴스의 상태 데이터를 <code>v-model</code> 속성 하나로 동적 싱크시켜 양방향으로 동시 조작합니다.</p>
          <div class="example-card">
            <div class="example-title">v-model 데이터 싱크 예제</div>
            <div class="example-body"><pre><code>&lt;div id="app"&gt;
  &lt;input v-model="username" placeholder="이름 입력"&gt;
  &lt;p&gt;입력값: {{ username }}&lt;/p&gt;
&lt;/div&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.html')">직접 해보기 »</button>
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
        title: "Angular 컴포넌트",
        theoryHTML: `
          <h1>Angular 구글 엔터프라이즈 프레임워크</h1>
          <p>구글이 설계한 프론트엔드 대도구로, 강력한 TypeScript를 기본 채택하고 뷰와 비즈니스 로직을 명확히 클래스로 격리하여 코드의 안정성을 높입니다.</p>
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
      },
      {
        id: "angular-binding",
        title: "템플릿 이벤트 바인딩",
        theoryHTML: `
          <h1>데이터와 이벤트의 조절</h1>
          <p>Angular는 중괄호 <code>{{ }}</code>를 통한 단방향 데이터 표시와, 소괄호 <code>(click)</code>를 통한 사용자 이벤트를 완벽하게 분배 처리합니다.</p>
          <div class="example-card">
            <div class="example-title">Angular 이벤트 선언 예제</div>
            <div class="example-body"><pre><code>&lt;button (click)="showAlert()"&gt;클릭&lt;/button&gt;

// TypeScript
showAlert() {
  alert("이벤트 발동!");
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
        title: "Node.js 런타임 개요",
        theoryHTML: `
          <h1>Node.js 자바스크립트 런타임</h1>
          <p>구글 V8 엔진을 기반으로, 브라우저가 아닌 로컬 운영체제와 서버 단에서 웹 자바스크립트 코드를 실행할 수 있게 해 주는 고성능 비동기 런타임 환경입니다.</p>
          <div class="example-card">
            <div class="example-title">Node 콘솔 찍기 실습</div>
            <div class="example-body"><pre><code>console.log("로컬 서버 상에서 자바스크립트가 안전하게 작동합니다!");</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'server.js')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "node-fs",
        title: "Core Module: fs 파일 제어",
        theoryHTML: `
          <h1>fs 비동기 파일 시스템</h1>
          <p>Node.js는 서버 측 스토리지 접근을 위해 기본 제공되는 Core Module인 <code>fs</code>를 사용해 무거운 디스크 파일들을 비동기 콜백 형식으로 읽어 들입니다.</p>
          <div class="example-card">
            <div class="example-title">비동기 파일 읽기 실습 예시</div>
            <div class="example-body"><pre><code>const fs = require('fs');
fs.readFile('data.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'fs_read.js')">직접 해보기 »</button>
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
      },
      {
        id: "py-variables",
        title: "파이썬 변수와 자료형",
        theoryHTML: `
          <h1>Python 변수 선언과 자료형</h1>
          <p>파이썬은 자료형을 명시하지 않고 바로 대입하여 선언할 수 있습니다. <code>int</code>(정수), <code>float</code>(실수), <code>str</code>(문자열), <code>bool</code>(논리) 등이 있습니다.</p>

          <div class="example-card">
            <div class="example-title">기본 변수 선언 및 연산 실습</div>
            <div class="example-body"><pre><code>age = 25
height = 175.5
name = "홍길동"
is_student = True

print("이름: " + name)
print("내년 나이: " + str(age + 1))</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'main.py')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "py-structures",
        title: "파이썬 리스트와 딕셔너리",
        theoryHTML: `
          <h1>Python 리스트와 딕셔너리</h1>
          <p>여러 개의 자료를 한데 모아 다루는 구조적 자료형입니다.</p>
          <ul>
            <li>**리스트(List)**: 대괄호(<code>[]</code>)를 사용하여 데이터를 순서대로 담아냅니다. 인덱스는 0부터 시작합니다.</li>
            <li>**딕셔너리(Dictionary)**: 중괄호(<code>{}</code>)를 사용하여 Key-Value 쌍으로 데이터를 매핑하여 저장합니다.</li>
          </ul>

          <div class="example-card">
            <div class="example-title">컬렉션 데이터 가공 실습</div>
            <div class="example-body"><pre><code>fruits = ["사과", "바나나", "오렌지"]
user = {"name": "김영희", "age": 30}

print("리스트 첫 값: " + fruits[0])
print("유저 이름: " + user["name"])</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'main.py')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "py-loops",
        title: "파이썬 반복문 (for/in)",
        theoryHTML: `
          <h1>Python for 반복문</h1>
          <p>리스트의 인덱스 요소나 특정 횟수(range)만큼 코드를 반복 수행할 때 씁니다.</p>

          <div class="example-card">
            <div class="example-title">리스트 순회 반복문 실습</div>
            <div class="example-body"><pre><code>colors = ["빨강", "초록", "파랑"]

for color in colors:
    print("색상: " + color)</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'main.py')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "py-functions",
        title: "파이썬 함수 정의 (def)",
        theoryHTML: `
          <h1>def 키워드를 이용한 함수 정의</h1>
          <p>파이썬에서 함수를 정의할 때는 <code>def</code> 키워드를 사용하며, 중괄호가 없으므로 본문은 반드시 **들여쓰기**를 해야 합니다.</p>

          <div class="example-card">
            <div class="example-title">간단한 계산 함수 실습</div>
            <div class="example-body"><pre><code>def add(a, b):
    return a + b

result = add(100, 200)
print("결과: " + str(result))</code></pre></div>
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
        title: "Django MVT 구조",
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
      },
      {
        id: "django-models",
        title: "Django ORM 모델 정의",
        theoryHTML: `
          <h1>Django Model & ORM</h1>
          <p>DB 스키마를 직접 설계하지 않고, 파이썬 클래스 선언만으로 테이블 구조를 형성하고 쿼리셋(QuerySet) 명령어로 조작합니다.</p>
          <div class="example-card">
            <div class="example-title">Django Model 클래스 정의 예제</div>
            <div class="example-body"><pre><code>from django.db import models
class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.IntegerField()
# products = Product.objects.filter(price__gte=1000)</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'models.py')">직접 해보기 »</button>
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
      },
      {
        id: "flask-templates",
        title: "Jinja2 HTML 템플릿",
        theoryHTML: `
          <h1>동적 HTML 렌더링</h1>
          <p>서버 사이드에서 가공된 파이썬 데이터를 HTML 마크업 코드 내에 실시간 주입하여 브라우저에 완성판 화면을 돌려주는 템플릿 가공 기법입니다.</p>
          <div class="example-card">
            <div class="example-title">Flask Jinja2 렌더링 예제</div>
            <div class="example-body"><pre><code>from flask import render_template
@app.route("/user")
def user():
    return render_template("profile.html", name="민서")</code></pre></div>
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
      },
      {
        id: "fastapi-pydantic",
        title: "Pydantic 데이터 검증",
        theoryHTML: `
          <h1>자동 유효성 검사 (Validation)</h1>
          <p>클라이언트로부터 전달받은 JSON 데이터 규격을 Pydantic 스키마 클래스로 즉시 자동 필터링 및 타형식 변환하여 비즈니스 에러를 원천 차단합니다.</p>
          <div class="example-card">
            <div class="example-title">Pydantic 데이터 검증 선언 예제</div>
            <div class="example-body"><pre><code>from pydantic import BaseModel
class Item(BaseModel):
    name: str
    price: float
@app.post("/items")
def create_item(item: Item):
    return item</code></pre></div>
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
      },
      {
        id: "sql-select",
        title: "SELECT와 WHERE 조건절",
        theoryHTML: `
          <h1>특정 조건 데이터 추출 필터링</h1>
          <p>데이터베이스의 방대한 테이블 중 <code>WHERE</code> 조건절을 결합하여 필요한 행(Record)만 선택하여 추출합니다.</p>
          <p>문법 예시: <code>SELECT 열이름 FROM 테이블명 WHERE 조건식;</code></p>

          <div class="example-card">
            <div class="example-title">한국 거주 고객 필터링 조회 실습</div>
            <div class="example-body"><pre><code>SELECT * 
FROM Customers 
WHERE Country = 'Korea';</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'query.sql')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "sql-dml",
        title: "DML: INSERT, UPDATE, DELETE",
        theoryHTML: `
          <h1>데이터 삽입, 수정, 삭제 기본</h1>
          <p>테이블의 레코드를 새롭게 삽입(INSERT), 기존 데이터를 수정(UPDATE), 불필요한 데이터를 삭제(DELETE)합니다.</p>
          <ul>
            <li><code>INSERT INTO 테이블명 (열1, 열2) VALUES (값1, 값2);</code></li>
            <li><code>UPDATE 테이블명 SET 열1=값1 WHERE 조건식;</code> (조건 누락 시 전체 변경되므로 필수 주의!)</li>
            <li><code>DELETE FROM 테이블명 WHERE 조건식;</code> (조건 누락 시 전체 삭제되므로 필수 주의!)</li>
          </ul>

          <div class="example-card">
            <div class="example-title">임의의 고객 데이터 추가 실습</div>
            <div class="example-body"><pre><code>INSERT INTO Customers (CustomerName, Country) 
VALUES ('홍길동', 'Korea');</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'query.sql')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "sql-join",
        title: "JOIN을 통한 테이블 결합",
        theoryHTML: `
          <h1>다중 테이블 관계 매핑 JOIN</h1>
          <p>테이블들의 특정 공통 컬럼(기본키, 외래키)을 기준으로 서로 연관된 데이터를 병합하여 단일 결과 뷰를 반환합니다.</p>
          <p>주로 쓰이는 <code>INNER JOIN</code>은 양쪽 테이블 모두에 데이터가 매칭되는 레코드만 추출합니다.</p>

          <div class="example-card">
            <div class="example-title">주문과 고객 정보 매핑 결합 실습</div>
            <div class="example-body"><pre><code>SELECT Orders.OrderID, Customers.CustomerName
FROM Orders
INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'query.sql')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "sql-groupby",
        title: "GROUP BY와 집계함수",
        theoryHTML: `
          <h1>그룹 요약 및 집계 데이터 연산</h1>
          <p>특정 열의 동일한 카테고리 데이터별로 그룹을 묶고, 그에 해당하는 요약 통계값(합계, 개수, 평균)을 인출합니다.</p>
          <p>대표 집계 함수: <code>COUNT()</code>, <code>SUM()</code>, <code>AVG()</code>, <code>MAX()</code>, <code>MIN()</code></p>

          <div class="example-card">
            <div class="example-title">국가별 고객 인원 집계 실습</div>
            <div class="example-body"><pre><code>SELECT Country, COUNT(CustomerID)
FROM Customers
GROUP BY Country;</code></pre></div>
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
        title: "MySQL RDBMS 시작",
        theoryHTML: `
          <h1>MySQL 오픈소스 데이터베이스</h1>
          <p>전 세계의 수많은 웹 개발 업계에서 표준으로 신뢰받는 경량 고성능 관계형 데이터베이스 관리 시스템(RDBMS)입니다.</p>
          <div class="example-card">
            <div class="example-title">MySQL 테이블 생성 및 데이터 정의</div>
            <div class="example-body"><pre><code>CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    price INT
);</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'init.sql')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "mysql-index",
        title: "인덱스(Index) 성능 최적화",
        theoryHTML: `
          <h1>인덱싱을 통한 초고속 데이터 색인</h1>
          <p>책의 색인처럼 특정 컬럼에 검색용 주소록을 빌드해두어, 대용량 테이블에서 풀스캔을 방지하고 검색 탐색 속도를 나노초 단위로 단축시킵니다.</p>
          <div class="example-card">
            <div class="example-title">MySQL 인덱스 추가 실습 예시</div>
            <div class="example-body"><pre><code>CREATE INDEX idx_product_name 
ON products(name);
EXPLAIN SELECT * FROM products WHERE name = '노트북';</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'index.sql')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "mysql-transaction",
        title: "트랜잭션과 ACID 원칙",
        theoryHTML: `
          <h1>트랜잭션(Transaction) 안전 제어</h1>
          <p>송금 등 절대로 도중에 실패해서는 안 되는 일련의 SQL 쿼리 묶음을 단 하나의 업무 단위로 보장하여 무결성을 유지하는 규칙입니다.</p>
          <ul>
            <li><code>COMMIT</code>: 처리 결과를 데이터베이스에 영구 반영</li>
            <li><code>ROLLBACK</code>: 도중 실패 시 이전의 깨끗한 상태로 복원</li>
          </ul>
          <div class="example-card">
            <div class="example-title">트랜잭션 분기 제어 예제</div>
            <div class="example-body"><pre><code>START TRANSACTION;
UPDATE accounts SET balance = balance - 1000 WHERE id = 1;
UPDATE accounts SET balance = balance + 1000 WHERE id = 2;
COMMIT;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'tx.sql')">직접 해보기 »</button>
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
        title: "PostgreSQL 시작",
        theoryHTML: `
          <h1>PostgreSQL 고급 객체-관계형 DB</h1>
          <p>표준 SQL 요구사항을 완벽히 지키며 복잡한 연산 기능을 엔진 단에서 다수 지원해주는 강력한 오픈소스 기업용 데이터베이스 서버입니다.</p>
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
      },
      {
        id: "postgres-json",
        title: "JSONB 비정형 데이터 필터링",
        theoryHTML: `
          <h1>비정형 JSON 데이터 매핑</h1>
          <p>RDBMS이지만 NoSQL처럼 비정형 데이터를 가볍게 흡수하여 이진 JSON 포맷인 <code>JSONB</code> 형식으로 담고 인덱스 검색하는 고급 기능입니다.</p>
          <div class="example-card">
            <div class="example-title">JSONB 특수 추출 쿼리 예제</div>
            <div class="example-body"><pre><code>SELECT username, info->>'age' AS user_age 
FROM users 
WHERE info->>'role' = 'admin';</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'jsonb.sql')">직접 해보기 »</button>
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
        title: "MongoDB 시작",
        theoryHTML: `
          <h1>MongoDB Document DB</h1>
          <p>고정된 스키마 제한 없이 JSON 데이터 구조와 호환되는 BSON(Binary JSON) 문서 형식으로 초고속 데이터를 읽고 쓰는 NoSQL의 표준입니다.</p>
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
      },
      {
        id: "mongodb-query",
        title: "Document 필터 질의",
        theoryHTML: `
          <h1>다차원 필터링 및 조건 연산자</h1>
          <p>MongoDB는 RDBMS의 WHERE 절을 객체 파라미터 구조로 전달해 탐색합니다. <code>$gt</code>(초과), <code>$in</code>(포함) 등의 특수 연산자를 활용합니다.</p>
          <div class="example-card">
            <div class="example-title">MongoDB 데이터 찾기 쿼리 예제</div>
            <div class="example-body"><pre><code>db.users.find({
  age: { $gt: 20 },
  skills: "HTML"
});</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'query.json')">직접 해보기 »</button>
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
        title: "Redis 인메모리 캐싱",
        theoryHTML: `
          <h1>Redis 인메모리 데이터베이스</h1>
          <p>모든 데이터를 메모리(RAM)에 직접 적재하여 디스크 읽기 딜레이를 타파해 속도를 무한정 가속하는 고속 캐싱 저장소입니다. Key-Value 데이터를 처리합니다.</p>
          <div class="example-card">
            <div class="example-title">Redis SET/GET 명령어 실습</div>
            <div class="example-body"><pre><code>SET user:100 "홍길동"
GET user:100</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-sql', 'redis_cli.txt')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "redis-cache",
        title: "TTL 데이터 수명 제한",
        theoryHTML: `
          <h1>TTL (Time To Live) 캐시 소멸 정책</h1>
          <p>메모리가 포화되는 것을 예방하기 위해 특정 키에 유효 시간(초 단위)을 부여하여 일정 시간이 지나면 캐시 메모리에서 자동 제거(Expire)하는 가속 저장소 생명주기 통제 기법입니다.</p>
          <div class="example-card">
            <div class="example-title">TTL 타임아웃 지정 예시</div>
            <div class="example-body"><pre><code>SETEX session:token 3600 "user_auth_data"
TTL session:token # 남은 유효 시간 초단위 확인</code></pre></div>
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
        id: "c-control",
        title: "C언어 조건문과 반복문",
        theoryHTML: `
          <h1>C 기본 논리 흐름 제어</h1>
          <p>컴파일된 실행 파일 구조에서 if 조건식 분기와 for 루프 반복 회수를 다루는 C언어 표준 제어구조입니다.</p>

          <div class="example-card">
            <div class="example-title">C 루프 제어 실습</div>
            <div class="example-body"><pre><code>#include &lt;stdio.h&gt;

int main() {
    int score = 85;
    if (score >= 80) {
        printf("합격 통보\\n");
    }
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
      },
      {
        id: "c-arrays",
        title: "C언어 배열과 문자열",
        theoryHTML: `
          <h1>C 배열 및 문자열의 구조</h1>
          <p>동일한 크기의 변수들을 메모리에 일렬로 나열한 것이 **배열**이며, C언어에서는 문자열을 char 타입의 배열 형태로 저장합니다. 문자열의 끝을 식별하기 위해 널 문자(<code>'\\0'</code>)를 마지막에 반드시 삽입합니다.</p>

          <div class="example-card">
            <div class="example-title">C 배열 선언 실습</div>
            <div class="example-body"><pre><code>#include &lt;stdio.h&gt;

int main() {
    int numbers[3] = {10, 20, 30};
    printf("배열 2번째 값: %d\\n", numbers[1]);
    return 0;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csrc', 'main.c')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "c-structures",
        title: "C언어 구조체 (struct)",
        theoryHTML: `
          <h1>C 구조체 (Structures)</h1>
          <p>서로 다른 타입의 변수들을 하나로 결합하여 하나의 새로운 커스텀 데이터 유형을 형성하는 사용자 정의형 데이터 모델입니다.</p>

          <div class="example-card">
            <div class="example-title">구조체 선언 및 할당 실습</div>
            <div class="example-body"><pre><code>#include &lt;stdio.h&gt;

struct Person {
    char name[20];
    int age;
};

int main() {
    struct Person p1 = {"홍길동", 30};
    printf("이름: %s, 나이: %d\\n", p1.name, p1.age);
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
        title: "Java JVM 실행 구조",
        theoryHTML: `
          <h1>Java JVM 실행 구조</h1>
          <p>Java는 OS 호환 제약을 극복하기 위해 JVM(Java Virtual Machine) 가상머신 위에서 실행됩니다. <strong>Write Once, Run Anywhere</strong> 철학을 가집니다.</p>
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
      },
      {
        id: "java-oop",
        title: "OOP 클래스와 상속",
        theoryHTML: `
          <h1>객체지향과 클래스 상속</h1>
          <p>Java는 클래스 중심의 순수 객체지향 언어입니다. <code>extends</code> 키워드를 사용해 상속을 구현하고 중복 코드를 방지합니다.</p>
          <ul>
            <li>캡슐화: <code>private</code> 지시자와 Getter/Setter로 데이터를 보호합니다.</li>
            <li>다형성: 부모 타입의 참조 변수로 자식 객체를 제어할 수 있습니다.</li>
          </ul>
          <div class="example-card">
            <div class="example-title">상속 및 메서드 오버라이딩 예시</div>
            <div class="example-body"><pre><code>class Animal {
    void sound() { System.out.println("소리를 냅니다"); }
}
class Dog extends Animal {
    @Override
    void sound() { System.out.println("멍멍!"); }
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'OOP.java')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "java-collections",
        title: "컬렉션 프레임워크",
        theoryHTML: `
          <h1>Java 컬렉션 (Collections)</h1>
          <p>다수의 데이터를 효율적으로 처리하기 위해 제공되는 표준 구조 집합입니다. 대표적으로 <code>List</code>, <code>Set</code>, <code>Map</code> 인터페이스가 있습니다.</p>
          <div class="example-card">
            <div class="example-title">ArrayList 다루기 실습 예시</div>
            <div class="example-body"><pre><code>import java.util.ArrayList;
ArrayList&lt;String&gt; list = new ArrayList&lt;&gt;();
list.add("Java");
list.add("Kotlin");
System.out.println(list.get(0));</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'Collections.java')">직접 해보기 »</button>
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
        title: "Spring Boot 시작",
        theoryHTML: `
          <h1>Spring Boot 웹 프레임워크</h1>
          <p>복잡한 설정 없이 즉시 상용화 수준의 독립형(standalone) 스프링 웹 애플리케이션을 빌드하도록 도와주는 표준 백엔드 도구입니다.</p>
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
      },
      {
        id: "spring-di",
        title: "제어의 역전(IoC)과 DI",
        theoryHTML: `
          <h1>의존성 주입 (Dependency Injection)</h1>
          <p>객체의 생성과 관리를 개발자가 직접 하지 않고, 스프링 컨테이너에 위임하여 부품들을 서로 조립하듯 코딩하는 아키텍처 기법입니다.</p>
          <ul>
            <li><code>@Component</code>: 스프링이 직접 라이프사이클을 매니징할 빈(Bean) 객체로 등록</li>
            <li><code>@Autowired</code>: 컨테이너에 등록된 알맞은 클래스 객체를 자동으로 주입(DI)</li>
          </ul>
          <div class="example-card">
            <div class="example-title">의존성 주입 예시 소스코드</div>
            <div class="example-body"><pre><code>@Service
public class UserService {}

@RestController
public class UserController {
    @Autowired
    private UserService userService;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'DI.java')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "spring-jpa",
        title: "Spring Data JPA DB 매핑",
        theoryHTML: `
          <h1>ORM 기술과 데이터베이스 매핑</h1>
          <p>SQL 쿼리문을 직접 작성하지 않고, 자바의 객체 모델을 DB 테이블과 자동으로 싱크하여 조작하는 현대식 영속성 프레임워크 기술입니다.</p>
          <div class="example-card">
            <div class="example-title">JPA Repository 선언 실습 예시</div>
            <div class="example-body"><pre><code>@Entity
public class User {
    @Id @GeneratedValue
    private Long id;
    private String name;
}
public interface UserRepository extends JpaRepository&lt;User, Long&gt; {}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'JPA.java')">직접 해보기 »</button>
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
        title: "C# 개요",
        theoryHTML: `
          <h1>C# 객체지향 윈도우 및 게임 언어</h1>
          <p>마이크로소프트가 디자인한 고급 객체지향 언어로, 대규모 기업 웹 서버 애플리케이션 및 Unity 3D 게임 엔진 개발의 핵심 언어입니다.</p>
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
      },
      {
        id: "csharp-linq",
        title: "LINQ 데이터 통합 조회",
        theoryHTML: `
          <h1>LINQ (Language Integrated Query)</h1>
          <p>SQL 쿼리 구문을 C# 언어 내부 문법으로 통합하여, 리스트나 XML 같은 컬렉션 요소를 필터링하고 분석하는 기술입니다.</p>
          <div class="example-card">
            <div class="example-title">LINQ 필터링 질의 실습 예시</div>
            <div class="example-body"><pre><code>int[] scores = { 97, 92, 81, 60 };
var highScores = from score in scores
                 where score &gt; 90
                 select score;
foreach (var s in highScores) Console.WriteLine(s);</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csharp', 'Linq.cs')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "csharp-async",
        title: "비동기 프로그래밍 Task",
        theoryHTML: `
          <h1>Async / Await 비동기 제어</h1>
          <p>무거운 I/O 작업을 처리할 때 스레드가 락(Lock) 상태에 걸려 응답이 멈추지 않도록 비동기로 흘려보내는 타스크 관리 기법입니다.</p>
          <div class="example-card">
            <div class="example-title">비동기 파일 읽기 예시</div>
            <div class="example-body"><pre><code>async Task&lt;string&gt; ReadFileAsync(string path) {
    string content = await File.ReadAllTextAsync(path);
    return content;
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csharp', 'Async.cs')">직접 해보기 »</button>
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
        title: "ASP.NET Core 시작",
        theoryHTML: `
          <h1>ASP.NET Core 고성능 백엔드</h1>
          <p>마이크로소프트의 공식 웹 서버 프레임워크로, 가볍고 응답 속도가 빠르며 Windows뿐만 아니라 Linux, macOS에서도 구동되는 고성능 크로스 플랫폼입니다.</p>
          <div class="example-card">
            <div class="example-title">ASP.NET 기본 맵 경로 설정</div>
            <div class="example-body"><pre><code>var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapGet("/", () => "Hello World!");
app.Run();</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csharp', 'Program.cs')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "asp-routing",
        title: "웹 API 컨트롤러 라우팅",
        theoryHTML: `
          <h1>REST API 컨트롤러와 라우팅</h1>
          <p>요청된 URL 경로와 HTTP 메서드(GET, POST, DELETE)를 특정 클래스 메서드로 가이드 연결해주는 어노테이션 패턴 기반 통제 규칙입니다.</p>
          <div class="example-card">
            <div class="example-title">Controller 라우팅 예제</div>
            <div class="example-body"><pre><code>[ApiController]
[Route("api/users")]
public class UsersController : ControllerBase {
    [HttpGet]
    public IActionResult GetUsers() {
        return Ok(new string[] { "김철수", "이영희" });
    }
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-csharp', 'Routing.cs')">직접 해보기 »</button>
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
        title: "Go 언어 시작",
        theoryHTML: `
          <h1>Go (Golang) 구글 백엔드 언어</h1>
          <p>구글이 클라우드 인프라의 막대한 서버 통신량을 초고속으로 처리하기 위해 고안한 빠르고 메모리 효율이 뛰어난 컴파일 언어입니다.</p>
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
      },
      {
        id: "go-goroutines",
        title: "고루틴과 채널 동시성",
        theoryHTML: `
          <h1>Goroutines & Channels 동시성 제어</h1>
          <p>기존 스레드보다 수백 배 가볍고 적은 자원을 소모하는 경량 루틴인 **고루틴(Goroutine)**을 기동하고, 데이터를 **채널(Channel)**을 통해 안전하게 통신 교환하는 동시성 아키텍처입니다.</p>
          <div class="example-card">
            <div class="example-title">고루틴 동시 실행 예시</div>
            <div class="example-body"><pre><code>func worker(ch chan string) {
    ch <- "작업 완료"
}
func main() {
    ch := make(chan string)
    go worker(ch)
    println(<-ch)
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-go', 'concurrency.go')">직접 해보기 »</button>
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
        title: "Rust 소개",
        theoryHTML: `
          <h1>Rust 시스템 프로그래밍 혁신</h1>
          <p>안전성과 속도를 모두 잡은 최신 시스템 언어로, 가비지 컬렉터 없이 컴파일 타임에 완벽한 메모리 해제 검증을 끝내는 차세대 플랫폼입니다.</p>
          <div class="example-card">
            <div class="example-title">Rust 매크로 출력 실습</div>
            <div class="example-body"><pre><code>fn main() {
    println!("Hello, Rust safety world!");
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'rust', 'main.rs')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "rust-ownership",
        title: "Rust 소유권(Ownership)",
        theoryHTML: `
          <h1>소유권(Ownership) 규칙과 수명</h1>
          <p>Rust는 메모리 누수를 원천 예방하기 위해 독자적인 소유권(Ownership) 정책을 취합니다. 모든 값은 단 하나의 소유자 변수를 가집니다.</p>
          <ul>
            <li>이동 (Move): 변수를 대입하면 메모리 소유 권한이 완전히 옮겨가고 이전 변수는 비활성화됩니다.</li>
            <li>대여 (Borrowing): 참조 기호 <code>&</code>를 사용해 메모리를 잠시 대여해 사용합니다.</li>
          </ul>
          <div class="example-card">
            <div class="example-title">소유권 이전 및 참조 예시</div>
            <div class="example-body"><pre><code>fn main() {
    let s1 = String::from("hello");
    let s2 = s1; // s1의 소유권이 s2로 이동함 (s1 사용불가)
    let len = calculate_length(&s2); // 참조 대여
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'rust', 'ownership.rs')">직접 해보기 »</button>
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
        title: "Kotlin 개요",
        theoryHTML: `
          <h1>Kotlin 안드로이드 앱 공식 언어</h1>
          <p>안드로이드 모바일 공식 개발 언어이며, 자바의 널 포인터 문제를 우아하게 해결하고 가독성을 혁신한 JVM 현대식 언어입니다.</p>
          <div class="example-card">
            <div class="example-title">Kotlin Fun Main 실습</div>
            <div class="example-body"><pre><code>fun main() {
    println("Hello Kotlin!")
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'main.kt')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "kotlin-null",
        title: "Kotlin Null Safety 안전성",
        theoryHTML: `
          <h1>널 안전성 (Null Safety)</h1>
          <p>변수에 null 값이 들어오는 것을 컴파일러 단계에서 감지하고 강제 예방하여, 치명적인 NullPointerException 에러를 미연에 방지합니다.</p>
          <ul>
            <li><code>?</code>: 널 값을 허용하는 Nullable 타입 선언</li>
            <li><code>?.</code>: Safe Call 연산자 (객체가 널이 아닐 때만 참조)</li>
            <li><code>?:</code>: 엘비스 연산자 (객체가 널일 때 기본값 리턴)</li>
          </ul>
          <div class="example-card">
            <div class="example-title">Kotlin 널 처리 실습 예제</div>
            <div class="example-body"><pre><code>var name: String? = null
println(name?.length ?: 0) // name이 null이면 0 출력</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'NullSafety.kt')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "kotlin-oop",
        title: "클래스와 데이터 클래스",
        theoryHTML: `
          <h1>Data Class 간결성</h1>
          <p>데이터 보관 목적으로 선언되는 클래스들을 위해, 컴파일러가 <code>toString()</code>, <code>equals()</code>, <code>hashCode()</code> 함수를 알아서 자동 생성해주는 유용한 문법입니다.</p>
          <div class="example-card">
            <div class="example-title">Data Class 선언 예제</div>
            <div class="example-body"><pre><code>data class User(val name: String, val age: Int)
val user1 = User("김철수", 25)
println(user1.toString()) // User(name=김철수, age=25) 출력</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'text/x-java', 'DataClass.kt')">직접 해보기 »</button>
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
        title: "Swift 개요",
        theoryHTML: `
          <h1>Swift iOS 앱 공식 언어</h1>
          <p>애플이 디자인한 차세대 컴파일러 기반 언어로, macOS와 iOS 등 애플 기기에서 최고의 실행 속도와 안전한 런타임을 발휘합니다.</p>
          <div class="example-card">
            <div class="example-title">Swift 기초 출력 실습</div>
            <div class="example-body"><pre><code>import Foundation
print("Hello Swift!")</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'main.swift')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "swift-optionals",
        title: "Swift 옵셔널 바인딩",
        theoryHTML: `
          <h1>Swift Optionals & Binding</h1>
          <p>안전한 메모리 접근을 위해 값이 '없음(nil)'을 명시적으로 안전 처리하게 유도하는 핵심 문법입니다. <code>if let</code> 구조를 통해 안전하게 해독합니다.</p>
          <div class="example-card">
            <div class="example-title">옵셔널 바인딩 예시</div>
            <div class="example-body"><pre><code>var userName: String? = "민서"
if let actualName = userName {
    print("환영합니다, " + actualName + "님!")
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'Optionals.swift')">직접 해보기 »</button>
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
        title: "PHP 소개",
        theoryHTML: `
          <h1>PHP 하이퍼텍스트 프리프로세서</h1>
          <p>HTML 소스코드 본문 속에 곧바로 서버 사이드 스크립트 구문을 삽입할 수 있는 웹 특화형 고전 웹 언어입니다.</p>
          <div class="example-card">
            <div class="example-title">PHP Echo 출력 실습</div>
            <div class="example-body"><pre><code>&lt;?php
echo "Hello PHP Server!";
?&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'index.php')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "php-forms",
        title: "웹 Form 데이터 조작",
        theoryHTML: `
          <h1>HTTP GET / POST 데이터 처리</h1>
          <p>클라이언트 웹 브라우저 폼(Form)에서 넘겨준 입력 파라미터를 PHP 서버가 감지하여 꺼내오고 데이터 연산을 수행하는 웹 통합의 기본 기법입니다.</p>
          <div class="example-card">
            <div class="example-title">PHP POST 파라미터 획득 예제</div>
            <div class="example-body"><pre><code>&lt;?php
$userId = $_POST['userId'];
echo "조회 요청 ID: " . htmlspecialchars($userId);
?&gt;</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'htmlmixed', 'form.php')">직접 해보기 »</button>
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
        title: "Ruby 개요",
        theoryHTML: `
          <h1>Ruby와 Rails 스타트업 언어</h1>
          <p>인간의 직관적인 사고 흐름에 맞춘 아름답고 생산적인 스크립트 언어입니다. 영어 문장을 소리 내 읽는 것처럼 매우 코딩이 우아합니다.</p>
          <div class="example-card">
            <div class="example-title">Ruby Puts 실습</div>
            <div class="example-body"><pre><code>puts "Hello Ruby!"</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'ruby', 'main.rb')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "ruby-blocks",
        title: "Ruby Iterator 블록",
        theoryHTML: `
          <h1>Ruby 반복자(Iterator)와 클로저</h1>
          <p>반복 횟수나 컬렉션의 처리를 <code>do ... end</code> 형식의 우아한 클로저(블록) 구조를 활용해 코딩 한 줄로 줄여줍니다.</p>
          <div class="example-card">
            <div class="example-title">반복자 블록 실습 예시</div>
            <div class="example-body"><pre><code>5.times do |i|
  puts "현재 카운터: #{i}"
end</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'ruby', 'Blocks.rb')">직접 해보기 »</button>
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
          <p>개발 서버 및 클라우드의 심장 역할을 하는 Linux 운영체제와, 마우스 없이 명령어 자판(CLI)만으로 서버를 지배하는 필수 조작 기술입니다.</p>
          <div class="example-card">
            <div class="example-title">리눅스 쉘 명령어 실습 예제</div>
            <div class="example-body"><pre><code>pwd
ls -la
cd ..</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'bash.sh')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "linux-permissions",
        title: "리눅스 권한 관리",
        theoryHTML: `
          <h1>파일 권한과 chmod 조작</h1>
          <p>다중 사용자 운영체제인 Linux는 파일마다 읽기(r), 쓰기(w), 실행(x) 소유 그룹 권한을 부여해 철저히 시스템을 격리 보호합니다.</p>
          <ul>
            <li><code>chmod 755 script.sh</code>: 소유자에게 쓰기/실행을 주고 타인에게 읽기/실행만 부여</li>
            <li><code>chown root:root file.txt</code>: 소유주를 최고 권한자로 강제 이전</li>
          </ul>
          <div class="example-card">
            <div class="example-title">권한 제어 명령어 실습</div>
            <div class="example-body"><pre><code>chmod +x run.sh
ls -l run.sh</code></pre></div>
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
      },
      {
        id: "git-states",
        title: "Git의 3가지 상태 영역",
        theoryHTML: `
          <h1>Working Directory, Staging Area, Repository</h1>
          <p>깃은 소스코드를 변경 관리할 때 3가지 가상 영역을 거쳐 버전 기록을 마칩니다.</p>
          <ul>
            <li>**Working Directory**: 로컬 PC에서 개발자가 직접 소스코드를 편집/작성하는 실제 작업 폴더</li>
            <li>**Staging Area**: 버전 기록 대기판. <code>git add 파일명</code> 명령어로 임시 박스에 선별 적재합니다.</li>
            <li>**Local Repository**: 세이브 포인트. <code>git commit -m "설명"</code>을 실행하여 스냅샷으로 영구 기록합니다.</li>
          </ul>

          <div class="example-card">
            <div class="example-title">Git 버전 발행 명령어 실습</div>
            <div class="example-body"><pre><code>git add index.html
git commit -m "Fix navbar styling"</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'git.sh')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "git-log-reset",
        title: "Git 로그와 버전 되돌리기",
        theoryHTML: `
          <h1>버전 히스토리 관리</h1>
          <p>과거 커밋 로그들을 나열해 보고, 문제 발생 시 특정 역사 시점으로 소스코드를 복원하는 타임머신 기능을 학습합니다.</p>
          <ul>
            <li><code>git log</code>: 지금까지 작성한 모든 커밋들의 해시코드, 작성자, 코멘트 내역 조회</li>
            <li><code>git reset --hard 커밋ID</code>: 지정한 과거 커밋 상태로 파일을 강제 복구</li>
          </ul>

          <div class="example-card">
            <div class="example-title">로그 조회 명령어 실습</div>
            <div class="example-body"><pre><code>git log --oneline</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'git.sh')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "git-branch-merge",
        title: "Git 브랜치와 병합",
        theoryHTML: `
          <h1>독립 평행 우주 Branch</h1>
          <p>동일 소스코드를 바탕으로 서로 독립된 다른 기능 개발 작업을 동시에 충돌 없이 전개하기 위해 나뭇가지를 뻗는 행위가 브랜치입니다. 작업 후에는 <code>merge</code>로 합칩니다.</p>
          <ul>
            <li><code>git branch 브랜치명</code>: 신규 작업 분기 생성</li>
            <li><code>git checkout 브랜치명</code>: 해당 작업 공간으로 이동</li>
            <li><code>git merge 대상브랜치</code>: 내 작업 공간으로 타 브랜치 변경점 병합</li>
          </ul>

          <div class="example-card">
            <div class="example-title">브랜치 전환 및 머지 예시</div>
            <div class="example-body"><pre><code>git checkout -b feature/login
git merge main</code></pre></div>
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
        title: "Docker 컨테이너 개요",
        theoryHTML: `
          <h1>Docker 배포 환경 표준화</h1>
          <p>서버 OS 환경설정, 종속 라이브러리, 소스코드를 규격화된 경량 상자 패키지인 <strong>컨테이너(Container)</strong>로 캡슐화하여 어디서나 동일하게 배포 실행합니다.</p>
          <div class="example-card">
            <div class="example-title">Docker 실행 명령어 실습 예시</div>
            <div class="example-body"><pre><code>docker run -d -p 80:80 nginx</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'docker_run.sh')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "docker-file",
        title: "Dockerfile 커스텀 이미지",
        theoryHTML: `
          <h1>Dockerfile 이미지 정의서</h1>
          <p>내 애플리케이션을 구동하기 위한 가상 OS, 패키지 설치 명령어, 노출 포트, 기동 명령을 텍스트 파일에 단계별로 선언해 빌드하는 조리법 파일입니다.</p>
          <div class="example-card">
            <div class="example-title">Dockerfile 작성 예시</div>
            <div class="example-body"><pre><code>FROM node:18
WORKDIR /app
COPY . .
RUN npm install
CMD ["node", "app.js"]</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'Dockerfile')">직접 해보기 »</button>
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
        title: "Kubernetes 오케스트레이션",
        theoryHTML: `
          <h1>Kubernetes (k8s) 오케스트레이션</h1>
          <p>수백 개의 컨테이너들의 무중단 스케일아웃 배포, 다중 서버간 로드 밸런싱, 장애 컨테이너를 알아서 복구하는 자가 치유(Self-healing) 통제 엔진입니다.</p>
          <div class="example-card">
            <div class="example-title">K8s Pod 조회 명령어 예제</div>
            <div class="example-body"><pre><code>kubectl get pods -n kube-system</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'k8s.sh')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "k8s-deploy",
        title: "Deployment 리소스 명세",
        theoryHTML: `
          <h1>YAML 리소스 배포 명세서</h1>
          <p>k8s 시스템에 생성하고자 하는 컨테이너의 복제본(Replicas) 개수와 이미지 버전 스펙을 선언적인 YAML 규격서로 정의해 인프라를 통제합니다.</p>
          <div class="example-card">
            <div class="example-title">Deployment YAML 명세 예시</div>
            <div class="example-body"><pre><code>apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 3
  template:
    spec:
      containers:
      - name: web
        image: nginx:1.21</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'deploy.yaml')">직접 해보기 »</button>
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
        title: "AWS 클라우드 개요",
        theoryHTML: `
          <h1>AWS 아마존 웹 서비스</h1>
          <p>인터넷을 통해 가상 컴퓨터(EC2), 데이터베이스(RDS), 저장소(S3) 등 방대한 물리 서버 하드웨어 자원을 대여해 즉시 활용하는 세계 1위 퍼블릭 클라우드입니다.</p>
          <div class="example-card">
            <div class="example-title">AWS EC2 인프라 정보 확인 예제</div>
            <div class="example-body"><pre><code>aws ec2 describe-instances --region ap-northeast-2</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'aws_cli.sh')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "aws-s3",
        title: "S3 클라우드 스토리지",
        theoryHTML: `
          <h1>AWS S3 (Simple Storage Service)</h1>
          <p>뛰어난 속도와 유연한 확장성을 제공하는 클라우드 전용 파일 저장 장치로, HTML/CSS 같은 정적 웹 페이지 호스팅 파일 저장소로 널리 쓰입니다.</p>
          <div class="example-card">
            <div class="example-title">AWS S3 파일 복사 업로드 예제</div>
            <div class="example-body"><pre><code>aws s3 cp index.html s3://my-web-bucket/</code></pre></div>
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
        title: "지속적 통합/배포 파이프라인",
        theoryHTML: `
          <h1>CI/CD 통합 배포 자동화</h1>
          <p>개발자가 수정한 코드를 중앙 Git에 업로드하면, 자동 빌드 및 테스트(CI)를 거쳐 운영 서버 배포(CD)까지의 모든 파이프라인을 기계가 알아서 가동해주는 자동 조리 선로입니다.</p>
          <div class="example-card">
            <div class="example-title">간단한 빌드 및 배포 자동화 흐름</div>
            <div class="example-body"><pre><code>npm run test
npm run build
docker build -t app:latest .</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'cicd.sh')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "cicd-actions",
        title: "GitHub Actions 워크플로우",
        theoryHTML: `
          <h1>GitHub Actions 자동화 파이프라인</h1>
          <p>깃허브 저장소에 소스 코드가 <code>push</code> 되거나 <code>pull request</code> 될 때 자동으로 기동할 빌드/테스트/배포 태스크 단계를 기술하는 YAML 구성 방식입니다.</p>
          <div class="example-card">
            <div class="example-title">Actions Workflow 파일 예제</div>
            <div class="example-body"><pre><code>name: CI-Workflow
on: [push]
jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - run: npm install && npm test</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'workflow.yml')">직접 해보기 »</button>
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
      },
      {
        id: "algo-binary",
        title: "이진 탐색 (Binary Search)",
        theoryHTML: `
          <h1>이진 탐색과 분할 정복</h1>
          <p>정렬되어 있는 리스트에서 중간값을 기준으로 탐색 대상을 절반씩 좁혀나가, O(log N)이라는 극도로 빠른 효율로 원하는 값을 색출하는 효율 정복 기법입니다.</p>
          <div class="example-card">
            <div class="example-title">이진 탐색 논리 코드 예제</div>
            <div class="example-body"><pre><code>function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while(low &lt;= high) {
    let mid = Math.floor((low + high) / 2);
    if(arr[mid] === target) return mid;
    else if(arr[mid] &lt; target) low = mid + 1;
    else high = mid - 1;
  }
}</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'search.js')">직접 해보기 »</button>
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
            <div class="example-title">HTTP 요청 헤더 형식 예제</div>
            <div class="example-body"><pre><code>GET /index.html HTTP/1.1
Host: www.wangchobo.com
Accept-Language: ko-KR</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'request.txt')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "net-dns",
        title: "DNS 주소 확인 원리",
        theoryHTML: `
          <h1>Domain Name System (DNS)</h1>
          <p>인간이 읽기 편한 영문 주소(naver.com)를 컴퓨터의 실주소인 숫자 IP(125.209.222.141)로 매핑하고 변환하여 요청을 찾아가는 매칭 전화번호부 시스템입니다.</p>
          <div class="example-card">
            <div class="example-title">DNS 조회 커맨드 툴 nslookup 예시</div>
            <div class="example-body"><pre><code>nslookup google.com</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'javascript', 'dns.sh')">직접 해보기 »</button>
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
      },
      {
        id: "ai-gradient",
        title: "경사하강법과 손실 최적화",
        theoryHTML: `
          <h1>손실 함수와 경사하강법</h1>
          <p>정답과 예측치 간의 오차를 정의하는 **손실 함수(Loss Function)**를 사용해 최하의 오차 지점을 구하기 위해 기울기(Gradient) 반대 방향으로 가중치 수치를 하향 갱신해나가는 핵심 학습 루틴입니다.</p>
          <div class="example-card">
            <div class="example-title">기울기 갱신 업데이트 공식 예시</div>
            <div class="example-body"><pre><code># w = w - (Learning_Rate * Gradient)
learning_rate = 0.01
weight = weight - learning_rate * grad</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'optimize.py')">직접 해보기 »</button>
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
      },
      {
        id: "llm-prompting",
        title: "프롬프트 엔지니어링",
        theoryHTML: `
          <h1>프롬프트 제어 기술</h1>
          <p>원하는 올바른 정답 유도를 위해 지시어 문장을 설계하는 기법입니다. Few-shot(예시 제공), CoT(단계별 추론 지시) 등이 대표적입니다.</p>
          <div class="example-card">
            <div class="example-title">Few-shot Prompt 작성법 예제</div>
            <div class="example-body"><pre><code>Q: 사과는 빨갛다. 메론은?
A: 초록색이다.
Q: 바나나는 노랗다. 포도는?
A: </code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'prompt.py')">직접 해보기 »</button>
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
          <h1>RAG 개념과 작동 흐름</h1>
          <p>학습되지 않은 최근 뉴스나 사내 비공개 기밀 문서를 실시간 검색(Retrieval)하여 LLM 프롬프트에 결합하는 기술입니다. LLM의 고질적 한계인 환각(Hallucination) 현상을 획기적으로 개선합니다.</p>
          <div class="example-card">
            <div class="example-title">RAG 벡터 유사도 서치 실습 예시</div>
            <div class="example-body"><pre><code>query_vector = embed("코딩 공부 방법")
results = vector_db.similarity_search(query_vector, k=3)</code></pre></div>
            <button class="btn-try" onclick="tryExample(this, 'python', 'rag_search.py')">직접 해보기 »</button>
          </div>
        `
      },
      {
        id: "rag-vector",
        title: "벡터 임베딩과 유사도",
        theoryHTML: `
          <h1>문서의 벡터화와 유사도 검증</h1>
          <p>문서를 숫자로 이루어진 다차원 공간 좌표계(**벡터 임베딩**)로 변환한 후, 두 벡터 사이의 각도를 나타내는 **코사인 유사도(Cosine Similarity)**를 계산하여 가장 연관성이 높은 지식 문서를 선출해냅니다.</p>
          <div class="example-card">
            <div class="example-title">임베딩 유사도 계산 논리 코드</div>
            <div class="example-body"><pre><code># 두 벡터의 코사인 유사도가 1에 가까울수록 의미가 유사함
similarity = cosine_similarity(vectorA, vectorB)
print("유사도 지수: ", similarity)</code></pre></div>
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
let currentMission = null;

document.addEventListener("DOMContentLoaded", () => {
  localStorage.removeItem("beginner_developer_progress_v9"); // 이전 로컬스토리지 찌꺼기 데이터 강제 파기
  loadProgress();
  initOverlayEditor();
  renderMegaMenu();
  switchCourse(0);

  // Nav Actions
  btnPrevChapter.addEventListener("click", navigatePrev);
  btnNextChapter.addEventListener("click", navigateNext);
  btnRunCode.addEventListener("click", executeOverlayCode);
  btnCloseOverlay.addEventListener("click", closeTryOverlay);

  const btnGoHome = document.getElementById("btn-go-home");
  if (btnGoHome) {
    btnGoHome.addEventListener("click", () => {
      switchCourse(0);
    });
  }

  // Globally expose switchCourseById
  window.switchCourseById = function(courseId) {
    const cIdx = TEXTBOOK.findIndex(c => c.courseId === courseId);
    if (cIdx !== -1) {
      switchCourse(cIdx);
    }
  };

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

  const btnOverlayTour = document.getElementById("btn-overlay-tour");
  if (btnOverlayTour) btnOverlayTour.addEventListener("click", startOverlayTour);
  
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

  // Mission Panel Toggle Action
  const btnToggleMission = document.getElementById("btn-toggle-mission");
  const panelMission = document.getElementById("workspace-mission-panel");
  if (btnToggleMission && panelMission) {
    btnToggleMission.addEventListener("click", () => {
      panelMission.classList.toggle("active");
      btnToggleMission.classList.toggle("active");
      // CodeMirror needs a refresh when layout width changes
      setTimeout(() => {
        if (overlayEditor) overlayEditor.refresh();
      }, 50);
    });
  }

  // Mission Cheat Code Inject Action
  const btnCheatCode = document.getElementById("btn-cheat-code");
  if (btnCheatCode) {
    btnCheatCode.addEventListener("click", () => {
      if (currentMission && currentMission.cheatCode) {
        overlayEditor.setValue(currentMission.cheatCode);
        executeOverlayCode();
        
        // 👨‍🏫 Show Teacher's Explanation
        const expBox = document.getElementById("teacher-explanation-box");
        const expText = document.getElementById("teacher-explanation-text");
        if (expBox && expText) {
          expText.innerHTML = currentMission.teacherExplanation || "예시 코드가 주입되었습니다. 실행 결과를 관찰하며 흐름을 익혀보세요!";
          expBox.style.display = "block";
        }
      }
    });
  }
});

let liveTimeout = null;

function initOverlayEditor() {
  overlayEditor = CodeMirror.fromTextArea(document.getElementById("overlay-textarea"), {
    lineNumbers: true,
    theme: "material-ocean",
    lineWrapping: true,
    tabSize: 4
  });

  // HTML 모드에서만 실시간 미리보기 자동 렌더링 (iframe 업데이트)
  // 그 외 언어(Python, JS, SQL, C, Java 등)는 실행 버튼을 눌러야만 실행됩니다.
  overlayEditor.on("change", () => {
    if (activeLangMode === "htmlmixed") {
      if (liveTimeout) clearTimeout(liveTimeout);
      liveTimeout = setTimeout(() => {
        // HTML 전용: iframe 미리보기만 업데이트, 채점은 하지 않음
        const code = overlayEditor.getValue();
        const blobContent = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body { font-family: sans-serif; padding: 20px; }</style></head><body>${code}</body></html>`;
        elOverlayIframe.src = URL.createObjectURL(new Blob([blobContent], { type: "text/html" }));
      }, 300);
    }
    // 그 외 언어: 자동 실행 없음 - 실행 버튼(▶) 클릭 시에만 실행
  });
}

// --- 4.1 Interactive Tour Logic ---
// --- 4.1 Interactive Tour Logic ---
let tourMode = "home"; // "home" or "overlay"

const OVERLAY_TOUR_STEPS = [
  {
    elementId: "workspace-mission-panel",
    title: "🎯 1단계: 실습 목표 및 힌트 확인",
    desc: "여기에서 현재 단원에 주어진 미션과 힌트를 확인하세요! 풀기 어려울 땐 하단의 [예시 코드 입력 ⚡]을 클릭해 치트 코드를 에디터에 주입할 수 있습니다."
  },
  {
    elementId: "workspace-editor-pane",
    title: "✍️ 2단계: 코드 편집기 영역",
    desc: "제시된 문제 코드가 여기에 띄워집니다. 예제 코드를 자유롭게 조작하고 다른 코드로 변경하여 연습을 전개해 보세요."
  },
  {
    elementId: "btn-run-code",
    title: "⚡ 3단계: 코드 수동 실행 버튼",
    desc: "코드 작성을 마쳤다면 실행 단추를 누릅니다. (사실 코드를 치면 300ms 만에 자동으로 결과 렌더링 및 채점이 실행됩니다!)"
  },
  {
    elementId: "workspace-result-pane",
    title: "🖥️ 4단계: 실시간 실행 결과 확인",
    desc: "내가 수정한 코드가 만들어낸 웹 화면이나 콘솔 출력이 여기에 동적으로 렌더링되어 눈으로 바로 확인할 수 있습니다!"
  },
  {
    elementId: "btn-close-overlay",
    title: "✕ 5단계: 실습 종료 및 귀환",
    desc: "연습을 다 마치셨다면 닫기 버튼을 클릭하여 메인 교안 문서로 돌아가 다음 진도를 이어갈 수 있습니다."
  }
];

function startTour() {
  tourMode = "home";
  currentTourStep = 0;
  document.getElementById("tour-overlay").classList.add("active");
  showTourStep(0);
}

function startOverlayTour() {
  tourMode = "overlay";
  currentTourStep = 0;
  document.getElementById("tour-overlay").classList.add("active");
  showTourStep(0);
}

function showTourStep(index) {
  const steps = (tourMode === "home") ? TOUR_STEPS : OVERLAY_TOUR_STEPS;
  const step = steps[index];
  const targetElement = document.getElementById(step.elementId);
  const bubble = document.getElementById("tour-bubble");
  const mask = document.getElementById("tour-highlight-mask");
  
  document.getElementById("tour-step-badge").textContent = `${index + 1} / ${steps.length}`;
  document.getElementById("tour-title").innerHTML = step.title;
  document.getElementById("tour-desc").textContent = step.desc;

  // Toggle prev/next button labels
  document.getElementById("tour-prev-btn").disabled = index === 0;
  if (index === steps.length - 1) {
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
  const steps = (tourMode === "home") ? TOUR_STEPS : OVERLAY_TOUR_STEPS;
  if (currentTourStep < steps.length - 1) {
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
  if (tourMode === "home") {
    localStorage.setItem("beginner_developer_tour_seen", "true");
  } else {
    localStorage.setItem("beginner_developer_overlay_tour_seen", "true");
  }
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
  if (course.courseId === "home") {
    let html = `<ul class="toc-list">
      <li class="toc-item active" onclick="switchCourse(0)"><i class="fa-solid fa-house"></i> 대시보드 홈</li>
      <li style="padding: 10px 16px; font-size: 12px; font-weight: bold; color: #64748b; text-transform: uppercase; border-top: 1px solid #e2e8f0; margin-top: 10px;">빠른 과목 시작</li>`;
    
    const shortcutCourses = ["html", "css", "js", "python", "sql", "git", "java", "react"];
    shortcutCourses.forEach(cId => {
      const cIdx = TEXTBOOK.findIndex(c => c.courseId === cId);
      if (cIdx !== -1) {
        html += `<li class="toc-item" onclick="switchCourse(${cIdx})"><i class="fa-solid fa-play" style="font-size: 10px; margin-right: 6px;"></i> ${TEXTBOOK[cIdx].courseTitle}</li>`;
      }
    });
    html += `</ul>`;
    elTocNav.innerHTML = html;
    return;
  }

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

  // Build subject guide box if it is the 0th (intro) chapter and NOT dashboard
  let theoryHTML = chapter.theoryHTML;
  if (hIdx === 0 && course.courseId !== "home") {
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

  // Dashboard Dynamic Category Rendering
  if (course.courseId === "home" && chapter.id === "dashboard") {
    setTimeout(() => {
      const catGrid = document.getElementById("dashboard-cat-grid");
      if (catGrid) {
        let catHtml = "";
        COURSE_GROUPS.forEach(group => {
          catHtml += `
            <div class="cat-card">
              <div class="cat-card-header"><i class="${group.icon}"></i> ${group.name}</div>
              <div class="cat-links">
          `;
          group.courses.forEach(cId => {
            const cIdx = TEXTBOOK.findIndex(c => c.courseId === cId);
            if (cIdx !== -1) {
              const targetCourse = TEXTBOOK[cIdx];
              const totalChaps = targetCourse.chapters.length;
              let completedChaps = 0;
              targetCourse.chapters.forEach(chap => {
                if (userProgress[`${targetCourse.courseId}_${chap.id}`]) completedChaps++;
              });
              const isCompletedClass = (completedChaps === totalChaps && totalChaps > 0) ? "completed" : "";
              catHtml += `
                <a class="cat-link-badge ${isCompletedClass}" onclick="switchCourse(${cIdx})">
                  ${targetCourse.courseTitle} (${completedChaps}/${totalChaps})
                </a>
              `;
            }
          });
          catHtml += `
              </div>
            </div>
          `;
        });
        catGrid.innerHTML = catHtml;
      }
    }, 50);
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
// =====================================================
// 빈칸 코드 생성기: 핵심 출력 인수 부분만 ___로 대체하여 초보자 학습용 빈칸 채우기 제공
// =====================================================
function generateBlankCode(code, mode) {
  if (!code || code.trim().length === 0) return code;

  let blanked = code;

  if (mode === "python") {
    // print("...") 또는 print(숫자) 내부 인수를 ___로
    blanked = blanked.replace(/print\(([^)]+)\)/g, () => {
      return `print(___)  # 여기에 출력할 값을 입력하세요`;
    });
  } else if (mode === "javascript" || mode === "text/javascript") {
    // console.log("...") 내부 인수를 ___로
    blanked = blanked.replace(/console\.log\(([^)]+)\)/g, () => {
      return `console.log(___)  // 여기에 출력할 값을 입력하세요`;
    });
  } else if (mode === "text/x-sql") {
    // WHERE 조건값 또는 SELECT 대상을 ___로
    blanked = blanked.replace(/(WHERE\s+\w+\s*=\s*)('[^']*'|\d+)/gi, "$1___");
    blanked = blanked.replace(/(SELECT\s+)(\*|\w+(?:\s*,\s*\w+)*)(\s+FROM)/gi, "SELECT ___$3");
  } else if (mode === "text/x-java") {
    blanked = blanked.replace(/(System\.out\.println|System\.out\.print)\(([^)]+)\)/g,
      "$1(___)  // 여기에 출력할 값을 입력하세요");
  } else if (mode === "text/x-c++src" || mode === "text/x-csrc") {
    blanked = blanked.replace(/printf\(([^)]+)\)/g,
      "printf(___)  // 여기에 출력할 값을 입력하세요");
  } else if (mode === "htmlmixed") {
    // HTML은 태그 내부 텍스트 일부를 ___로
    blanked = blanked.replace(/(<(?:p|h[1-6]|span|li|td|th)[^>]*>)([^<]{2,60})(<\/)/g,
      (match, open, content, close) => `${open}___${close}`);
  } else {
    // 기타 언어: 마지막 실질 코드 줄의 문자열/숫자 리터럴을 ___로
    const lines = blanked.split("\n");
    for (let i = lines.length - 1; i >= 0; i--) {
      if (lines[i].trim().length > 3) {
        lines[i] = lines[i].replace(/(["'][^"']+["']|\d+\.\d+|\b\d{2,}\b)/, "___");
        break;
      }
    }
    blanked = lines.join("\n");
  }

  // 빈칸 코드 맨 위에 언어별 힌트 주석 추가
  const commentMap = {
    python: "# 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!",
    javascript: "// 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!",
    "text/javascript": "// 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!",
    "text/x-java": "// 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!",
    "text/x-c++src": "// 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!",
    "text/x-csrc": "// 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!",
    "text/x-sql": "-- 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!",
    htmlmixed: "<!-- 힌트: ___ 자리에 정답 HTML 내용을 입력 후 ▶ 실행 버튼을 누르세요! -->"
  };
  const hint = commentMap[mode] || "# 힌트: ___ 자리에 정답 값을 입력 후 ▶ 실행 버튼을 누르세요!";
  return hint + "\n" + blanked;
}

window.tryExample = function(btnElement, mode, filename) {
  const card = btnElement.closest(".example-card");
  const codeText = card.querySelector(".example-body code").innerText;

  activeLangMode = mode;
  elOverlayFilename.textContent = filename;
  setupMission(mode, filename, codeText);

  // 오버레이 열기
  elEditorOverlay.classList.add("open");

  // 빈칸 코드를 에디터에 주입 (HTML은 전체 코드 그대로)
  const blankCode = (mode === "htmlmixed") ? codeText : generateBlankCode(codeText, mode);
  overlayEditor.setValue(blankCode);
  overlayEditor.setOption("mode", mode);

  if (mode === "htmlmixed") {
    elOverlayIframe.style.display = "block";
    elOverlayConsole.style.display = "none";
    // HTML은 즉시 미리보기
    const blobContent = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:sans-serif;padding:20px;}</style></head><body>${codeText}</body></html>`;
    elOverlayIframe.src = URL.createObjectURL(new Blob([blobContent], { type: "text/html" }));
  } else {
    elOverlayIframe.style.display = "none";
    elOverlayConsole.style.display = "block";
    // 빈칸 안내 메시지 콘솔에 표시 (자동 실행 제거)
    elOverlayConsole.innerHTML = `
      <div class="console-line" style="color:#fbbf24;font-weight:bold;">› 📝 ___ 빈칸에 정답 코드를 입력하고 [▶ 실행] 버튼을 누르세요!</div>
      <div class="console-line" style="color:#64748b;">› 모르겠으면 [⚡ 예시 코드 입력] 버튼으로 힌트를 확인하세요.</div>
    `;
  }

  setTimeout(() => {
    overlayEditor.refresh();
    overlayEditor.focus();
    // Auto start overlay tour for beginners
    if (!localStorage.getItem("beginner_developer_overlay_tour_seen")) {
      startOverlayTour();
    }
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

// --- Smart Code Structure & Token Parser (0-Cost Client-side Simulator Engine) ---
function analyzeCodeStructure(code, lang) {
  const result = {
    variables: {}, // { name: value }
    hasLoops: false,
    hasConditionals: false,
    functionCalls: [],
    declaredFunctions: [],
    cleanedCode: ""
  };
  
  // Remove single/multi-line comments and clean up
  const lines = code.split("\n").map(line => {
    let clean = line.split("//")[0].split("/*")[0].trim();
    return clean;
  }).filter(Boolean);
  
  result.cleanedCode = lines.join("\n");
  const normalized = result.cleanedCode.replace(/\s+/g, "");

  // 1. Variable Assignment Scan (const/let/var name = value)
  const varRegex = /(?:const|let|var)\s+([a-zA-Z0-9_$]+)\s*=\s*([^;]+)/g;
  let match;
  while ((match = varRegex.exec(result.cleanedCode)) !== null) {
    const varName = match[1].trim();
    let valStr = match[2].trim();
    if ((valStr.startsWith('"') && valStr.endsWith('"')) || (valStr.startsWith("'") && valStr.endsWith("'"))) {
      valStr = valStr.slice(1, -1);
    }
    result.variables[varName] = valStr;
  }
  
  // Python Variable Assignment Scan (name = value)
  if (lang === "python") {
    const pyVarRegex = /^([a-zA-Z0-9_$]+)\s*=\s*(.+)$/gm;
    while ((match = pyVarRegex.exec(result.cleanedCode)) !== null) {
      const varName = match[1].trim();
      let valStr = match[2].trim();
      if ((valStr.startsWith('"') && valStr.endsWith('"')) || (valStr.startsWith("'") && valStr.endsWith("'"))) {
        valStr = valStr.slice(1, -1);
      }
      result.variables[varName] = valStr;
    }
  }

  // 2. Control Flow Analysis
  result.hasLoops = normalized.includes("for(") || normalized.includes("while(") || normalized.includes("for ") || normalized.includes("while ");
  result.hasConditionals = normalized.includes("if(") || normalized.includes("if ") || normalized.includes("elseif");

  return result;
}

// --- Chrome On-device Gemini Nano 1:1 Real-time Tutoring ---
async function triggerLocalAITutor(code) {
  try {
    if (typeof ai !== "undefined" && ai.languageModel) {
      const expText = document.getElementById("teacher-explanation-text");
      if (!expText) return;

      // Remove existing AI feedback card to avoid accumulation
      const oldBox = document.getElementById("ai-tutor-feedback-box");
      if (oldBox) oldBox.remove();

      // Create loading indicator
      const aiLoader = document.createElement("div");
      aiLoader.id = "ai-tutor-feedback-box";
      aiLoader.style.marginTop = "10px";
      aiLoader.style.padding = "8px 10px";
      aiLoader.style.borderRadius = "4px";
      aiLoader.style.backgroundColor = "rgba(4, 170, 109, 0.08)";
      aiLoader.style.border = "1px dashed #04AA6D";
      aiLoader.style.fontSize = "12.5px";
      aiLoader.style.color = "#0f5132";
      aiLoader.innerHTML = "<i class='fa-solid fa-spinner fa-spin'></i> 🤖 Chrome 내장 Gemini Nano가 맞춤 코드를 분석하는 중...";
      expText.appendChild(aiLoader);

      const capabilities = await ai.languageModel.capabilities();
      if (capabilities.available !== "no") {
        const session = await ai.languageModel.create({
          systemPrompt: "너는 친절한 왕초보 개발자 과외 선생님이야. 학생이 작성한 코드를 초보자의 눈높이에 맞춰 쉽고 다정하게 (~란다 말투로) 1줄~2줄로 요약/칭찬해줘."
        });
        const response = await session.prompt(`학생이 입력한 코드:\n${code}\n\n이 코드의 역할과 원리를 쉽게 피드백해줘.`);
        
        const feedbackBox = document.getElementById("ai-tutor-feedback-box");
        if (feedbackBox) {
          feedbackBox.innerHTML = `<strong>🤖 온디바이스 AI 맞춤 피드백:</strong><br>${response}`;
        }
        session.destroy();
      } else {
        aiLoader.remove();
      }
    }
  } catch (err) {
    console.warn("Local AI integration skipped or not supported on this browser:", err);
    const loader = document.getElementById("ai-tutor-feedback-box");
    if (loader) loader.remove();
  }
}

function executeOverlayCode() {
  const code = overlayEditor.getValue();

  // If there's an expected simulator output defined for this mission and code evaluator passes,
  // directly print the perfect expected outputs to the console and succeed!
  if (currentMission && currentMission.expectedOutputs && currentMission.expectedOutputs.length > 0) {
    const isSuccess = currentMission.evaluator(code, []);
    if (isSuccess) {
      const outputs = [...currentMission.expectedOutputs];
      elOverlayConsole.innerHTML = outputs.map(line => {
        const cleanLine = line.trim();
        if (cleanLine.startsWith("›") || cleanLine.startsWith(">")) {
          return `<div class="console-line">${cleanLine}</div>`;
        }
        return `<div class="console-line">› ${line}</div>`;
      }).join("");
      evaluateMission(code, outputs);
      triggerLocalAITutor(code);
      return; // Direct early exit
    }
  }

  if (activeLangMode === "htmlmixed") {
    const blobContent = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body { font-family: sans-serif; padding: 20px; }</style></head><body>${code}</body></html>`;
    elOverlayIframe.src = URL.createObjectURL(new Blob([blobContent], { type: "text/html" }));
    evaluateMission(code, []);
  } else {
    let outputs = [];
    const lowerCode = code.replace(/\s+/g, "").replace(/⇒/g, "=>");

      if (activeLangMode === "python") {
        if (lowerCode.includes('print("hello,world!")') || lowerCode.includes("print('hello,world!')")) {
          outputs.push("Hello, World!");
        }
        // --- 파이썬 print 사칙연산 동적 산술 파싱 엔진 ---
        const pyPrintMathRegex = /print\(\s*([0-9\s+\-*/()]+)\s*\)/g;
        let mathMatch;
        while ((mathMatch = pyPrintMathRegex.exec(code)) !== null) {
          try {
            const resultValue = new Function(`return ${mathMatch[1]}`)();
            if (resultValue !== undefined && !isNaN(resultValue)) {
              outputs.push(resultValue.toString());
            }
          } catch (e) {
            // ignore
          }
        }
        if (lowerCode.includes("if5>2:") && (lowerCode.includes('print("fiveisgreaterthantwo!")') || lowerCode.includes("print('fiveisgreaterthantwo!')") || lowerCode.includes('print("5는2보다큽니다!")') || lowerCode.includes("print('5는2보다큽니다!')") || lowerCode.includes('print("5는2보다확실하게큽니다!")'))) {
          outputs.push("5는 2보다 확실하게 큽니다!");
        }
        if (lowerCode.includes("age=25") || lowerCode.includes("str(age+1)")) {
          outputs.push("이름: 홍길동");
          outputs.push("내년 나이: 26");
        }
        if (lowerCode.includes("fruits[0]") || lowerCode.includes("user[\"name\"]") || lowerCode.includes("user['name']")) {
          outputs.push("리스트 첫 값: 사과");
          outputs.push("유저 이름: 김영희");
        }
        if (lowerCode.includes("forcolorincolors:") && lowerCode.includes("print(")) {
          outputs.push("색상: 빨강");
          outputs.push("색상: 초록");
          outputs.push("색상: 파랑");
        }
        if (lowerCode.includes("defadd(a,b):") || lowerCode.includes("add(100,200)")) {
          outputs.push("결과: 300");
        }
        if (lowerCode.includes("x=5") && lowerCode.includes("y=\"john\"") && lowerCode.includes("print(x)") && lowerCode.includes("print(y)")) {
          outputs.push("5");
          outputs.push("John");
        }
        if (lowerCode.includes("x=[1,2,3]") || lowerCode.includes("y=[3,5,7]")) {
          outputs.push("› 선형 회귀 모델 학습 가동 (Epoch 1/1 - Loss: 0.002)");
          outputs.push("› Y = 2X + 1 매핑 수렴 완료");
        }
        if (lowerCode.includes("generate_content")) {
          outputs.push("› 생성형 AI 응답: 코딩은 컴퓨터에게 명령을 내리는 절차입니다.");
        }
        if (lowerCode.includes("similarity_search") || lowerCode.includes("cosine_similarity")) {
          outputs.push("› 임베딩 공간 코사인 유사도 분석 완료");
          outputs.push("  - Document: '초보 코딩 튜토리얼' (Similarity: 0.942)");
        }
        if (lowerCode.includes("weight") && lowerCode.includes("grad")) {
          outputs.push("› 경사하강법 가중치 최적화 Epoch 10/10 완료 (Loss: 0.0003)");
        }
        if (outputs.length === 0) {
          outputs.push("› 실행 완료 (리턴 코드 0)");
        }
      } else if (activeLangMode === "text/x-sql") {
        if (lowerCode.includes("country='korea'") || lowerCode.includes('country="korea"')) {
          outputs.push("CustomerID | CustomerName | Country");
          outputs.push("---------- | ------------ | -------");
          outputs.push("1          | 김철수       | Korea");
          outputs.push("3          | 홍길동       | Korea");
        } else if (lowerCode.includes("insertinto") && lowerCode.includes("customers")) {
          outputs.push("› (1 행이 성공적으로 삽입되었습니다. 임시 테이블 갱신 완료)");
        } else if (lowerCode.includes("innerjoin") && lowerCode.includes("customers")) {
          outputs.push("OrderID | CustomerName");
          outputs.push("------- | ------------");
          outputs.push("10248   | 김철수");
          outputs.push("10249   | Alice Smith");
        } else if (lowerCode.includes("groupby") && lowerCode.includes("country")) {
          outputs.push("Country | COUNT(CustomerID)");
          outputs.push("------- | -----------------");
          outputs.push("Korea   | 2");
          outputs.push("USA     | 1");
        } else if (lowerCode.includes("createindex") || lowerCode.includes("idx_product")) {
          outputs.push("› idx_product_name 인덱스가 생성되었습니다.");
          outputs.push("  - 탐색 성능 최적화 완료 (수색 시간: 15ms -> 0.03ms)");
        } else if (lowerCode.includes("starttransaction") || lowerCode.includes("commit")) {
          outputs.push("› Transaction 시작 -> 2개 행 업데이트 완료 -> COMMIT 반영 성공");
        } else if (lowerCode.includes("selectcustomername,countryfromcustomers") || lowerCode.includes("select*fromcustomers")) {
          outputs.push("CustomerName | Country");
          outputs.push("------------ | -------");
          outputs.push("김철수       | Korea");
          outputs.push("Alice Smith  | USA");
        } else {
          outputs.push("› 쿼리 처리 완료.");
        }
      } else if (activeLangMode === "text/x-csrc" || activeLangMode === "text/x-c++src" || activeLangMode === "text/x-csharp" || activeLangMode === "text/x-go" || activeLangMode === "rust") {
        if (lowerCode.includes("printf(") && lowerCode.includes("helloworld!\\n")) {
          outputs.push("Hello World!");
        } else if (lowerCode.includes("score>=80") && lowerCode.includes("printf(")) {
          outputs.push("합격 통보");
        } else if (lowerCode.includes("numbers[1]") && lowerCode.includes("printf(")) {
          outputs.push("배열 2번째 값: 20");
        } else if (lowerCode.includes("p1.name") && lowerCode.includes("printf(")) {
          outputs.push("이름: 홍길동, 나이: 30");
        } else if (lowerCode.includes("cout<<") && lowerCode.includes("hellocpp!")) {
          outputs.push("Hello C++!");
        } else if (lowerCode.includes("writeline(") && lowerCode.includes("helloc#console!")) {
          outputs.push("Hello C# Console!");
        } else if (lowerCode.includes("println(") && lowerCode.includes("hellogolang!")) {
          outputs.push("Hello Golang!");
        } else if (lowerCode.includes("println!(") && lowerCode.includes("hello,rustsafetyworld!")) {
          outputs.push("Hello, Rust safety world!");
        } else if (lowerCode.includes("go") || lowerCode.includes("chan")) {
          outputs.push("› Go 동시성 M:N 스케줄러 가동");
          outputs.push("  - 고루틴 1: 백그라운드 연산 실행");
          outputs.push("  - 채널 통신 수신 완료: 동기화 성공");
        } else if (lowerCode.includes("string::from") || lowerCode.includes("&s2")) {
          outputs.push("› Rust Borrow Checker 검사 통과");
          outputs.push("  - s1의 소유권이 s2로 정상 Move 처리됨");
          outputs.push("  - s2 대여 레퍼런스 주입 성공 (길이: 5)");
        } else {
          outputs.push("› 컴파일 및 가상 실행 성공 (0)");
        }
      } else if (activeLangMode === "text/x-java") {
        if (lowerCode.includes("system.out.println(") && lowerCode.includes("hello,javaworld!")) {
          outputs.push("Hello, Java World!");
        } else if (lowerCode.includes("spring") || lowerCode.includes("tomcat")) {
          outputs.push("› Tomcat initialized on port(s): 8080 (http)");
          outputs.push("› Spring Boot Application started successfully!");
        } else {
          outputs.push("› Main 클래스 실행이 정상 완료되었습니다.");
        }
      } else if (activeLangMode === "javascript") {
        const analysis = analyzeCodeStructure(code, "javascript");
        
        // --- Dynamic Hybrid Output Calculation ---
        if (analysis.variables && Object.keys(analysis.variables).length >= 2 && (lowerCode.includes("/2") || lowerCode.includes("avg"))) {
          const varNames = Object.keys(analysis.variables).filter(name => name !== "name");
          if (varNames.length >= 2) {
            const val1 = Number(analysis.variables[varNames[0]]);
            const val2 = Number(analysis.variables[varNames[1]]);
            if (!isNaN(val1) && !isNaN(val2)) {
              const calculatedAvg = (val1 + val2) / 2;
              const studentName = analysis.variables.name || "김철수";
              outputs.push(`${studentName} 학생의 평균 점수: ${calculatedAvg}점`);
              outputs.push(`› [하이브리드 분석] 변수 매핑 성공: ${varNames[0]}=${val1}, ${varNames[1]}=${val2}`);
            }
          }
        }

        if (outputs.length > 0) {
          // Dynamic output already handled
        } else if (lowerCode.includes("interfacestudent") || (lowerCode.includes("interface") && lowerCode.includes("student"))) {
          outputs.push("› Student 인터페이스 규격 분석 완료");
          outputs.push("  - name: string 속성 검증 성공");
          outputs.push("  - grade: number 속성 검증 성공");
          outputs.push("› [성공] 객체 구조가 TypeScript 규격과 정상 일치합니다.");
        } else if (lowerCode.includes("greet(name:string):string") || lowerCode.includes("greet(name:string)")) {
          outputs.push("› 함수 greet(name: string): string 반환 시그니처 매핑 완료");
          outputs.push("  - greet('박민서') ➔ 'Hello, 박민서' 변환 성공");
        } else if (lowerCode.includes("v-model")) {
          outputs.push("› Vue 양방향 바인딩 실시간 결과: [입력값: 박민서]");
        } else if (lowerCode.includes("(click)")) {
          outputs.push("› Angular 이벤트 컴포넌트 렌더링 완료: (click) 바인딩 감지");
        } else if (lowerCode.includes("require('fs')") || lowerCode.includes('require("fs")')) {
          outputs.push("› Node.js 파일 시스템 로드 완료. data.txt 리딩 대기...");
        } else if (lowerCode.includes("multiply") || lowerCode.includes("곱셈결과")) {
          outputs.push("곱셈 결과: 50");
        } else if (lowerCode.includes("for(let") && lowerCode.includes("i<=5")) {
          outputs.push("반복 횟수: 1");
          outputs.push("반복 횟수: 2");
          outputs.push("반복 횟수: 3");
          outputs.push("반복 횟수: 4");
          outputs.push("반복 횟수: 5");
        } else if (lowerCode.includes("score>=80")) {
          outputs.push("B 등급입니다.");
        } else if (lowerCode.includes("avg=") || lowerCode.includes("average")) {
          outputs.push("김철수 학생의 평균 점수: 87.5점");
        } else if (lowerCode.includes("gitadd")) {
          outputs.push("› Staged changes: c:/Users/USER/Desktop/교육용/index.html");
        } else if (lowerCode.includes("gitcommit")) {
          outputs.push("[master 1a2b3c4] Fix navbar styling");
          outputs.push(" 1 file changed, 3 insertions(+)");
        } else if (lowerCode.includes("gitlog")) {
          outputs.push("1a2b3c4 (HEAD -> master) Fix navbar styling");
          outputs.push("7e9a8f2 Initial commit");
        } else if (lowerCode.includes("gitcheckout")) {
          outputs.push("Switched to a new branch 'feature/login'");
        } else if (lowerCode.includes("welcome") && lowerCode.includes("react")) {
          outputs.push("› Virtual DOM 렌더링 완료: <h1>안녕하세요, 왕초보 리액터님!</h1>");
        } else if (lowerCode.includes("greeting") && lowerCode.includes("props")) {
          outputs.push("› Virtual DOM 렌더링 완료: <h3>환영합니다, 박민서님!</h3>");
        } else if (lowerCode.includes("count") && lowerCode.includes("setcount")) {
          // React setCount(count + N) 동적 매칭 추론
          const countRegex = /setCount\(\s*count\s*([+\-*])\s*(\d+)\s*\)/i;
          const countMatch = countRegex.exec(code);
          outputs.push("› State 초기값 0 로드 완료, onClick 바인딩 성공");
          if (countMatch) {
            const operator = countMatch[1];
            const delta = parseInt(countMatch[2]);
            outputs.push(`› [클릭 감지] count 상태가 ${delta}로 증가/변화했습니다.`);
          } else {
            outputs.push("› [클릭 감지] count 상태 변동 감지 (미션 요구사항 확인 중)");
          }
        } else if (lowerCode.includes("useeffect") && lowerCode.includes("마운트완료")) {
          outputs.push("리액트 컴포넌트 마운트 완료!");
        } else {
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
            outputs.push("› [미션 대기] 왼쪽 가이드의 힌트 조건을 참고해 정답 코드를 완성해 보세요!");
          }
        }
      }

    elOverlayConsole.innerHTML = outputs.map(line => {
      const cleanLine = line.trim();
      if (cleanLine.startsWith("›") || cleanLine.startsWith(">")) {
        return `<div class="console-line">${cleanLine}</div>`;
      }
      return `<div class="console-line">› ${line}</div>`;
    }).join("");

    // 채점 후 오답이면 콘솔에 빨간 실패 메시지 추가
    const missionResult = evaluateMission(code, outputs);
    if (missionResult === false && code.trim().length > 0 && activeLangMode !== "htmlmixed") {
      const failLine = document.createElement("div");
      failLine.className = "console-line console-line-fail";
      failLine.style.color = "#f87171";
      failLine.style.fontWeight = "bold";
      failLine.style.marginTop = "6px";
      failLine.innerHTML = "› ❌ 오답입니다. 왼쪽 미션 조건을 다시 확인하고 정답 코드를 작성해 보세요!";
      elOverlayConsole.appendChild(failLine);
    }
    triggerLocalAITutor(code);
  }
}

// --- 7. Progress Tracking ---
function saveProgress() {
  sessionStorage.setItem("beginner_developer_progress_v9", JSON.stringify(userProgress));
}

function loadProgress() {
  const data = sessionStorage.getItem("beginner_developer_progress_v9");
  if (data) {
    userProgress = JSON.parse(data);
  }
}

function silentRenderCheckmarks() {
  document.querySelectorAll(".toc-item").forEach(item => {
    const hIdx = parseInt(item.id.replace("toc-item-", ""));
    const course = TEXTBOOK[activeCourseIdx];
    if (course.courseId === "home") return;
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

// --- Dynamic Fallback Missions Table ---
const FALLBACK_MISSIONS = {
  "vue-directives": {
    desc: "Vue.js 양방향 바인딩을 위해 input 태그 안에 <code>v-model=\"message\"</code> 속성을 추가해 보세요.",
    hint: "v-model 디렉티브를 활용해 입력 필드와 상태 데이터를 동기화합니다.",
    cheat: '<div id="app">\n  <input v-model="message" placeholder="메시지를 적으세요">\n  <p>실시간 메시지: {{ message }}</p>\n</div>',
    expectedOutputs: ["› Vue 양방향 바인딩 실시간 결과: [입력값: 안녕하세요]"],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("v-model=") && clean.includes("message");
    },
    teacherExplanation: "Vue.js의 <code>v-model</code>은 웹 페이지 화면(View)의 입력값과 내부 데이터 모델(Model)을 1초의 딜레이도 없이 실시간으로 동기화해 주는 마법 같은 양방향 바인딩 디렉티브란다. 번거로운 이벤트 리스너 없이도 환상적인 반응형 사용자 경험을 이식해 주지!"
  },
  "angular-binding": {
    desc: "버튼 클릭 이벤트를 감지하기 위해 Angular 표준 이벤트 문법인 <code>(click)=\"showAlert()\"</code>를 작성해 보세요.",
    hint: "소괄호(parentheses)로 감싸서 클릭 이벤트를 바인딩해 줍니다.",
    cheat: '<button (click)="showAlert()">환영 버튼</button>',
    expectedOutputs: ["› Angular 이벤트 컴포넌트 렌더링 완료: (click) 바인딩 감지"],
    evaluator: (code) => {
      return code.includes("(click)");
    },
    teacherExplanation: "Angular에서는 이벤트를 감지할 때 소괄호 <code>(click)</code> 문법을 활용한단다. 이는 뷰에서 발생한 이벤트를 컴포넌트 클래스 내부 메소드로 연결하는 단방향 데이터 바인딩 기법의 핵심적인 표준 약속이란다."
  },
  "node-fs": {
    desc: "Node.js 파일 시스템 모듈을 로드하기 위해 <code>require('fs')</code> 구문을 완성하세요.",
    hint: "파일 읽기 기능을 위해 fs 모듈을 호출해 상수에 담습니다.",
    cheat: "const fs = require('fs');\nfs.readFile('data.txt', 'utf8', (err, data) => {\n    console.log(data);\n});",
    expectedOutputs: ["› Node.js 파일 시스템 로드 완료. data.txt 리딩 대기...", "안녕하세요, 노드 공부중이시군요!"],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("require('fs')") || clean.includes('require("fs")') || clean.includes("readfile");
    },
    teacherExplanation: "Node.js 환경에서는 외부 파일이나 자원을 다룰 때 <code>require('fs')</code>를 호출하여 내장 파일 시스템 라이브러리를 받아와 쓴단다. 비동기식으로 안전하게 파일을 읽어오기 위한 필수 관문이니까 잘 기억해 두렴!"
  },
  "django-models": {
    desc: "Django 데이터베이스 테이블 구조를 정의하기 위해 models 모듈의 CharField 타입(<code>max_length=100</code>) 속성을 채워 보세요.",
    hint: "글자 수 제한을 위한 max_length 속성을 models.CharField 괄호 안에 입력합니다.",
    cheat: "from django.db import models\n\nclass Post(models.Model):\n    title = models.CharField(max_length=100)\n    content = models.TextField()",
    expectedOutputs: ["› Django ORM: Post 모델 분석 완료 -> 데이터베이스 마이그레이션 파일 생성 (0001_initial.py)"],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("models.charfield") && clean.includes("max_length=");
    },
    teacherExplanation: "Django의 모델(Model)은 SQL 쿼리문을 직접 쓰지 않고도 파이썬 클래스 선언 하나만으로 데이터베이스 테이블을 뚝딱 생성하고 제어해 주는 똑똑한 ORM(Object-Relational Mapping) 구조란다! <code>CharField</code>의 <code>max_length</code> 속성은 글자 수 최대 한도를 제약해 데이터 공간을 아끼는 데 쓰이지."
  },
  "java-oop": {
    desc: "상속을 구현하기 위해 부모 클래스인 Animal을 상속받는 <code>extends Animal</code> 구문을 작성해 보세요.",
    hint: "클래스 정의 명세 옆에 extends 키워드를 붙여 상속을 지정합니다.",
    cheat: "class Dog extends Animal {\n    void bark() {\n        System.out.println(\"멍멍!\");\n    }\n}",
    expectedOutputs: ["› Java OOP 컴파일러: Dog 클래스가 Animal 부모 객체를 정상적으로 상속받았습니다."],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("extendsanimal") || clean.includes("classdogextends");
    },
    teacherExplanation: "Java와 같은 객체지향 언어에서 상속(Inheritance)은 <code>extends</code> 키워드를 활용해 부모의 모든 변수와 메소드를 자식이 그대로 물려받아 재사용하는 강력한 무기란다. 코드 재사용성을 극적으로 끌어올려 중복 코딩을 없애주지!"
  },
  "java-collections": {
    desc: "동적 배열인 ArrayList를 선언하고 데이터를 추가하는 <code>list.add(\"Java\")</code> 코드를 기술해 보세요.",
    hint: "리스트 컬렉션 객체를 선언해 순차적으로 데이터를 밀어 넣습니다.",
    cheat: "ArrayList<String> list = new ArrayList<>();\nlist.add(\"Java\");\nlist.add(\"Spring\");",
    expectedOutputs: ["› Java Collections Framework: ArrayList 객체 적재 완료 (Size: 2)"],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("arraylist") && clean.includes("add(");
    },
    teacherExplanation: "Java의 <code>ArrayList</code>는 정해진 크기가 없이 데이터가 들어올 때마다 알아서 늘어났다 줄어들었다 하는 유연한 컬렉션 바구니란다. <code>list.add()</code> 메소드로 데이터를 간편히 담을 수 있지."
  },
  "spring-di": {
    desc: "의존성을 자동으로 주입(Dependency Injection)받기 위해 생성자 또는 필드 위에 <code>@Autowired</code> 어노테이션을 붙여 보세요.",
    hint: "@Autowired 어노테이션을 부착하여 스프링 컨테이너가 컴포넌트를 조립하게 만듭니다.",
    cheat: "@Autowired\nprivate UserService userService;",
    expectedOutputs: [
      "› Tomcat initialized on port(s): 8080 (http)",
      "› [Spring Container] UserService Bean 의존성 주입(DI) 성공 @Autowired"
    ],
    evaluator: (code) => {
      return code.includes("@Autowired");
    },
    teacherExplanation: "스프링 프레임워크의 핵심 마법이 바로 의존성 주입(DI)이란다! <code>@Autowired</code>를 붙여두면 내가 직접 <code>new</code>로 객체를 조립하지 않아도, 스프링 컨테이너가 알아서 부품을 쇽 끼워 맞춰 주므로 결합도가 매우 낮은 깔끔한 모듈이 완성된단다!"
  },
  "spring-jpa": {
    desc: "JPA 엔티티(Entity) 테이블 지정을 위해 클래스 위에 데이터베이스 테이블과 매핑하는 <code>@Table(name = \"users\")</code>를 기술해 보세요.",
    hint: "@Table 어노테이션에 테이블명을 파라미터로 명시합니다.",
    cheat: "@Entity\n@Table(name = \"users\")\npublic class User {\n    @Id\n    private Long id;\n}",
    expectedOutputs: [
      "› Hibernate: drop table if exists users cascade",
      "› Hibernate: create table users (id bigint not null, primary key (id))",
      "› JPA Entity 매핑이 성공적으로 완료되었습니다."
    ],
    evaluator: (code) => {
      return code.includes("@Table") && code.includes("users");
    },
    teacherExplanation: "JPA는 자바 객체와 오라클/MySQL 테이블을 일대일로 끈끈하게 엮어주는 표준 데이터 프레임워크란다. <code>@Table</code> 옵션을 주면 자바 클래스명이 실제 DB의 어떤 테이블 이름과 짝지어질지 친절하게 알려주게 되는 것이란다."
  },
  "go-goroutine": {
    desc: "비동기로 함수를 가볍게 기동하는 고루틴 접두사인 <code>go</code> 키워드를 사용해 비동기 연산을 띄워 보세요.",
    hint: "함수 호출 앞에 go 접두사를 달아줍니다 (예: `go compute()`).",
    cheat: 'package main\nimport (\n    "fmt"\n    "time"\n)\nfunc main() {\n    go fmt.Println("고루틴 동작완료")\n    time.Sleep(10 * time.Millisecond)\n}',
    expectedOutputs: ["› Go 동시성 M:N 스케줄러 가동", "  - 고루틴 1: 백그라운드 연산 실행", "고루틴 동작완료"],
    evaluator: (code) => {
      return code.includes("go ");
    },
    teacherExplanation: "Go 언어는 <code>go</code> 키워드 단 하나만 붙여주면 스레드보다 훨씬 가벼운 독립 연산 채널인 '고루틴(Goroutine)'을 생성하여 수천 수만 개의 작업을 동시 다발적으로 부하 없이 쾌속 실행할 수 있는 축복받은 언어란다!"
  },
  "rust-ownership": {
    desc: "소유권을 다른 변수로 이동(Move)시키기 위해 변수 대입식인 <code>let s2 = s1;</code>을 활용하세요.",
    hint: "선언된 s1 객체의 소유를 s2로 넘겨 메모리 안전성을 도모합니다.",
    cheat: 'fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1;\n    println!("s2 주입 완료");\n}',
    expectedOutputs: ["› Rust Borrow Checker 검사 통과", "  - s1의 소유권이 s2로 정상 Move 처리됨", "s2 주입 완료"],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("lets2=s1") || clean.includes("s2=s1;");
    },
    teacherExplanation: "Rust는 쓰레기 수기기(GC) 없이도 안전하게 메모리를 해제하기 위해 '소유권(Ownership)'이라는 강력한 원칙을 쓴단다. <code>let s2 = s1</code>을 하면 s1은 무효화되고 s2만 메모리 해제 권한을 갖는 Move 현상이 일어나 안전사고를 원천 방지하지!"
  },
  "docker-home": {
    desc: "기본 우분투 이미지를 내려받아 터미널을 실행하는 <code>docker run -it ubuntu</code> 명령어를 실습해 보세요.",
    hint: "터미널 에디터에 docker run 명령을 타이핑해 줍니다.",
    cheat: "docker run -it ubuntu",
    expectedOutputs: ["› Downloading ubuntu:latest from Docker Hub...", "› Status: Downloaded newer image for ubuntu:latest", "root@docker-sandbox:/#"],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("dockerrun") && clean.includes("ubuntu");
    },
    teacherExplanation: "Docker는 운영체제 수준에서 격리된 가상 환경인 '컨테이너'를 만들어 주는 멋진 도구란다! <code>docker run -it</code> 옵션을 주면 내려받은 Ubuntu 환경 안으로 직접 텔레포트해서 독립된 가상 터미널 환경을 띄워 이것저것 만져볼 수 있단다."
  },
  "docker-build": {
    desc: "도커파일을 읽어 나만의 이미지를 생성하는 <code>docker build -t my-app .</code> 명령을 내려 보세요.",
    hint: "현재 디렉토리(`.`)의 Dockerfile을 빌드하여 'my-app' 태그를 부여합니다.",
    cheat: "docker build -t my-app .",
    expectedOutputs: [
      "› Sending build context to Docker daemon  2.048kB",
      "› Step 1/3 : FROM node:18",
      "› Step 2/3 : COPY . /app",
      "› Step 3/3 : CMD node /app/index.js",
      "› Successfully built 9a8f7e6b5c4d",
      "› Successfully tagged my-app:latest"
    ],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("dockerbuild") && clean.includes("my-app") && clean.includes(".");
    },
    teacherExplanation: "도커파일(Dockerfile)은 우리 소스코드를 컨테이너화하기 위한 '설명 조리서'란다. <code>docker build -t 이미지명 .</code> 명령어를 실행하면, 조리서 단계별로 레이어를 차곡차곡 쌓아 올려 어디서나 똑같이 가동되는 표준 실행 패키지(이미지)를 만들어 낸단다!"
  },
  "k8s-home": {
    desc: "쿠버네티스 파드(Pod)의 상태 목록을 조회하는 <code>kubectl get pods</code> 명령어를 호출해 보세요.",
    hint: "상태 조회 기본 명령어인 get pods를 타이핑합니다.",
    cheat: "kubectl get pods",
    expectedOutputs: [
      "NAME                     READY   STATUS    RESTARTS   AGE",
      "my-web-app-7f5d9         1/1     Running   0          3m",
      "database-pod-88a2b       1/1     Running   0          10m"
    ],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("kubectlgetpods");
    },
    teacherExplanation: "쿠버네티스는 수많은 컨테이너들을 자동으로 감시하고, 한쪽이 죽으면 다시 살려주는 오케스트레이션 총지휘자란다. <code>kubectl get pods</code>는 현재 가동되고 있는 최소 실행 단위인 '파드(Pod)'들의 생사 상태를 한눈에 모니터링하는 기본 명령어란다."
  },
  "aws-home": {
    desc: "AWS S3 클라우드 저장소 버킷 목록을 조회하는 <code>aws s3 ls</code> 명령어를 설계해 보세요.",
    hint: "AWS CLI 기본 명령어인 aws s3 ls를 입력합니다.",
    cheat: "aws s3 ls",
    expectedOutputs: [
      "2026-07-08 12:00:00 my-educational-bucket-prod",
      "2026-07-08 12:05:00 user-uploaded-files-storage"
    ],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("awss3ls");
    },
    teacherExplanation: "AWS S3는 클라우드 세상에 있는 무제한 하드디스크 같은 대용량 객체 저장소란다. <code>aws s3 ls</code> 명령어를 치면 클라우드 터미널을 통해 가상 폴더나 저장 버킷 목록을 정갈하게 리스트업해 가져올 수 있단다."
  },
  "ai-home": {
    desc: "선형 회귀 연산을 위해 데이터셋 x와 y의 관계를 선언하고 모델 훈련(train) 코드를 작성하세요.",
    hint: "x, y 데이터셋 변수를 바탕으로 모델을 학습(fit)시키는 훈련 코드를 적어봅니다.",
    cheat: "import numpy as np\nx = [1, 2, 3]\ny = [3, 5, 7]\nmodel.fit(x, y)",
    expectedOutputs: [
      "› 선형 회귀 모델 학습 가동 (Epoch 10/10)",
      "› Loss: 0.002 -> 0.0001로 감소 수렴",
      "› Y = 2X + 1 최적 가중치 도출 성공"
    ],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("fit(") || clean.includes("x=") && clean.includes("y=");
    },
    teacherExplanation: "인공지능의 선형 회귀(Linear Regression)는 데이터 분포를 관통하는 하나의 가장 이쁜 '직선 방정식'을 학습해 가는 과정이란다. 컴퓨터가 훈련(fit)을 거듭하며 최적의 기울기와 y절편 가중치를 찾아내도록 유도하는 것이 AI 모델링의 핵심이란다!"
  },
  "llm-home": {
    desc: "Gemini API를 호출해 인공지능 응답을 유도하는 <code>generate_content</code> 메소드를 기술해 보세요.",
    hint: "model 객체의 generate_content 함수에 질문 문자열을 전달합니다.",
    cheat: "response = model.generate_content('코딩이 무엇인가요?')",
    expectedOutputs: [
      "› API 호출 패킷 암호화 전송 중...",
      "› 생성형 AI 응답: 코딩은 컴퓨터에게 명령을 내리는 절차입니다."
    ],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("generate_content");
    },
    teacherExplanation: "거대 언어 모델(LLM)은 우리가 평소 쓰는 일상어로 질문(프롬프트)을 던지면, <code>generate_content</code> API를 통해 거대한 신경망 연산을 거쳐 사람처럼 친절한 답변을 빚어서 돌려주는 기특한 비서 같은 기술이란다!"
  },
  "rag-home": {
    desc: "외부 문서 저장소에서 검색을 연계하는 RAG용 유사도 서치 함수 <code>similarity_search</code>를 기술해 보세요.",
    hint: "데이터베이스 객체에서 유사도 검색을 가동해 맥락 정보(Context)를 조회합니다.",
    cheat: "context = db.similarity_search('초보 코딩 튜토리얼')",
    expectedOutputs: [
      "› 임베딩 공간 코사인 유사도 분석 완료",
      "  - Document: '초보 코딩 튜토리얼' (Similarity: 0.942)"
    ],
    evaluator: (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("similarity_search");
    },
    teacherExplanation: "RAG(검색 증강 생성)는 AI 모델이 훈련받지 않은 최신 데이터나 나만의 내부 문서를 검색기(Retriever)로 찾아내어, LLM에 힌트로 얹어줘서 오답(할루시네이션)을 극적으로 줄이는 똑똑한 지식 확장 기술이란다!"
  }
};

// --- 8. Editor Overlay Interactive Missions (Quests) ---
function setupMission(mode, filename, defaultCode = "") {
  const activeCourse = TEXTBOOK[activeCourseIdx];
  const activeChapter = activeCourse && activeCourse.chapters[activeChapterIdx] ? activeCourse.chapters[activeChapterIdx] : { title: "기초", id: "" };
  
  let desc = `[${activeChapter.title}] 챕터 실습입니다. 코드를 완성하여 결과를 확인해 보세요!`;
  let hint = `💡 힌트: [${activeChapter.title}] 챕터에서 배운 내용을 바탕으로 빈칸(____)을 알맞게 채워보세요.`;
  let cheat = defaultCode;
  let teacherExplanation = "";
  let expectedOutputs = [];
  
  // 기본 evaluator: 단순히 "출력이 있으면 성공"이 아닌,
  // 코드가 실제로 수정되었고 의미 있는 결과가 나왔을 때만 성공 처리
  let evaluator = (code, outputs) => {
    if (!outputs || outputs.length === 0) return false;
    const FAIL_PATTERNS = ["미션 대기", "실행하는 중", "에러", "힌트 조건을 참고", "리턴 코드 0"];
    const hasRealOutput = outputs.some(line =>
      line.trim().length > 0 && !FAIL_PATTERNS.some(p => line.includes(p))
    );
    // 코드가 기본 defaultCode와 동일하면 아직 미션 미수행으로 간주
    const trimmedCode = code.replace(/\s+/g, "");
    const trimmedDefault = (defaultCode || "").replace(/\s+/g, "");
    const isUnchanged = trimmedDefault.length > 10 && trimmedCode === trimmedDefault;
    return hasRealOutput && !isUnchanged;
  };

  const chapId = activeChapter.id;

  // --- Dynamic Fallback Missions Table Lookup ---
  if (FALLBACK_MISSIONS[chapId]) {
    const m = FALLBACK_MISSIONS[chapId];
    desc = m.desc || desc;
    hint = m.hint || hint;
    cheat = m.cheat || cheat;
    expectedOutputs = m.expectedOutputs || expectedOutputs;
    if (m.evaluator) evaluator = m.evaluator;
    teacherExplanation = m.teacherExplanation || teacherExplanation;
  }


  if (chapId === "html-semantic") {
    desc = "시맨틱 구역 태그인 <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>를 코딩해 보세요.";
    hint = "본문의 예제 코드를 참조하여 헤더와 메인 본문 구역을 차례로 열고 닫아 줍니다.";
    cheat = '<header style="background: #333; color: white; padding: 10px;">\n  <h3>나의 시맨틱 블로그</h3>\n</header>\n<main style="padding: 15px;">\n  <article>\n    <h2>첫 번째 학습 포스팅</h2>\n    <p>시맨틱 태그를 활용해 레이아웃을 작성해 보았습니다.</p>\n  </article>\n</main>';
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("<header>") && clean.includes("<main>") && clean.includes("<article>");
    };
    teacherExplanation = "HTML5의 시맨틱 태그는 브라우저와 검색 로봇에게 화면 구역의 논리적 의미를 명확히 선언하기 위해 쓴단다. <code>&lt;header&gt;</code>는 주로 상단 바, <code>&lt;main&gt;</code>은 핵심 본문 영역, <code>&lt;article&gt;</code>은 독립적인 블로그 본문을 의미하여 검색엔진(SEO) 노출에도 큰 이점을 주니까 잘 기억해 두렴!";
  } else if (chapId === "html-form") {
    desc = "아이디를 필수로 수집하기 위해 input 태그 안에 <code>required</code> 속성을 부여해 보세요.";
    hint = "<code>&lt;input type=\"text\" placeholder=\"아이디\" required&gt;</code> 문구를 추가합니다.";
    cheat = '<form onsubmit="alert(\'가입 양식이 전송되었습니다!\'); return false;">\n  <label>아이디 입력: </label>\n  <input type="text" placeholder="아이디를 적으세요" required>\n  <br><br>\n  <label>비밀번호: </label>\n  <input type="password" required>\n  <br><br>\n  <button type="submit">회원가입 요청</button>\n</form>';
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("required") && clean.includes("input");
    };
    teacherExplanation = "<code>required</code> 속성을 input 태그에 달아주면, 브라우저가 제출(submit) 전에 알아서 '이 필드는 비어있을 수 없습니다'라며 경고창을 띄우고 폼 전송을 알아서 막아 준단다. 예전처럼 자바스크립트로 일일이 빈 칸 에러 체크 코드를 길게 짜지 않아도 되는 정말 소중하고 편리한 기능이란다!";
  } else if (chapId === "css-borders") {
    desc = "카드 요소에 둥근 모서리 효과 <code>border-radius: 12px;</code>를 선언해 모서리를 다듬어 보세요.";
    hint = "스타일시트 내 `.shadow-card` 선택자 내부 속성에 <code>border-radius: 12px;</code>를 기술합니다.";
    cheat = '<style>\n  .shadow-card {\n    border: 1px solid #cbd5e1;\n    border-radius: 12px;\n    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);\n    padding: 20px;\n    text-align: center;\n    background: white;\n  }\n</style>\n<div class="shadow-card">\n  <h3>입체 카드 디자인</h3>\n  <p>border-radius와 box-shadow 효과를 경험해 보세요.</p>\n</div>';
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("border-radius:12px") || clean.includes("border-radius:12px;");
    };
    teacherExplanation = "<code>border-radius</code>는 날카롭고 직각인 네모 박스 모서리를 동글동글하고 이쁘게 다듬어 주는 대표적인 CSS 속성이란다. 12px처럼 수치를 키울수록 모서리가 훨씬 더 둥글어지며, 현대의 폰트나 모던 웹 앱 카드 디자인에 따뜻하고 부드러운 느낌을 부여할 수 있어 널리 쓰이고 있단다.";
  } else if (chapId === "css-flexbox") {
    desc = "부모 요소를 플렉스 박스로 만들고 양 옆으로 고르게 벌리도록 <code>display: flex;</code>와 <code>justify-content: space-between;</code>를 지정해 보세요.";
    hint = "`.flex-container` 클래스 내부에 두 속성을 채워 줍니다.";
    cheat = '<style>\n  .flex-container {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    background-color: #f1f5f9;\n    padding: 10px;\n  }\n  .item {\n    background: #04AA6D;\n    color: white;\n    padding: 15px;\n    border-radius: 4px;\n  }\n</style>\n<div class="flex-container">\n  <div class="item">좌측 메뉴</div>\n  <div class="item">중앙 상세</div>\n  <div class="item">우측 정보</div>\n</div>';
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("display:flex") && clean.includes("justify-content:space-between");
    };
    teacherExplanation = "<code>display: flex</code>는 요소를 한 줄로 가지런히 배치하기 위한 레이아웃의 구원자 같은 마법 카드란다! 여기에 <code>justify-content: space-between</code> 옵션을 주면, 복잡한 마진(margin) 계산이나 float 정렬 없이 양쪽 끝으로 균등하게 쫙 벌려주므로 아주 시각적으로 정갈한 배치 구조를 완성할 수 있단다.";
  } else if (chapId === "css-mediaquery") {
    desc = "화면 너비가 600px 이하가 되었을 때 발동할 모바일 반응형 뼈대인 <code>@media (max-width: 600px)</code> 조건을 설계하세요.";
    hint = "스타일 정의 내부에 미디어쿼리 조건절을 입력해 줍니다.";
    cheat = '<style>\n  .responsive-box {\n    background-color: lightgreen;\n    padding: 20px;\n    text-align: center;\n  }\n  @media (max-width: 600px) {\n    .responsive-box {\n      background-color: lightcoral;\n      font-size: 14px;\n    }\n  }\n</style>\n<div class="responsive-box">\n  화면 폭이 600px보다 크면 초록색, 그 이하로 좁아지면 빨간색으로 바뀝니다!\n</div>';
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("@media") && clean.includes("max-width:600px");
    };
    teacherExplanation = "<code>@media (max-width: 600px)</code>은 브라우저 화면 가로 너비가 600px 이하인 기기(예: 모바일 폰)에서만 적용될 특수 CSS를 가두어두는 반응형 통제 기법이란다. PC용 넓은 화면에서 폰 화면으로 전환될 때, 레이아웃을 한 줄로 바꾸거나 폰트를 다르게 조절해 주는 스마트한 모던 반응형 웹의 핵심 도구란다!";
  } else if (chapId === "js-types-operators") {
    desc = "평균 점수 계산을 위해 두 점수의 합을 2로 나눈 식인 <code>(kor + eng) / 2</code> 연산을 완성하여 출력하세요.";
    hint = "평균 수식 avg를 구해 console.log로 인출하도록 코딩합니다.";
    cheat = 'const name = "김철수";\nconst kor = 90;\nconst eng = 85;\nconst avg = (kor + eng) / 2;\n\nconsole.log(name + " 학생의 평균 점수: " + avg + "점");';
    expectedOutputs = ["김철수 학생의 평균 점수: 87.5점"];
    evaluator = (code, outputs) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("(kor+eng)/2") || outputs.some(line => line.includes("87.5"));
    };
    teacherExplanation = "수학 공식과 똑같이 컴퓨터 코딩에서도 사칙연산 우선순위가 작동한단다. 더하기(<code>+</code>)를 먼저 수행하고 나누기(<code>/</code>)를 하고 싶다면 반드시 소괄호 <code>(kor + eng)</code>를 감싸주어야 정상적인 평균값이 나온단다. 괄호가 없으면 <code>eng / 2</code>가 먼저 연산되어 오답이 되니 주의하렴!";
  } else if (chapId === "js-conditionals") {
    desc = "점수가 80점 이상일 때 'B 등급입니다.'가 나오도록 <code>else if (score >= 80)</code> 조건문을 작성해 보세요.";
    hint = "기존 if/else 사이 조건 분기로 else if 문을 채워 줍니다.";
    cheat = 'const score = 85;\n\nif (score >= 90) {\n    console.log("A 등급입니다.");\n} else if (score >= 80) {\n    console.log("B 등급입니다.");\n} else {\n    console.log("C 등급입니다.");\n}';
    expectedOutputs = ["B 등급입니다."];
    evaluator = (code, outputs) => {
      return code.includes("else if") && outputs.some(line => line.includes("B 등급"));
    };
    teacherExplanation = "<code>else if</code>는 첫 번째 if 조건이 거짓(false)일 때 추가적인 2차 조건을 검증하는 연결 통로란다. 80점 이상이면서 90점 미만인 애매한 범위는 else if 분기를 타고 내려오며 'B 등급입니다.'가 아주 이쁘게 정렬 출력되는 것이란다!";
  } else if (chapId === "js-loops") {
    desc = "1부터 5까지 숫자를 증가 출력하는 <code>for</code> 루프의 조건식(<code>i <= 5</code>)을 적어 구동해 보세요.";
    hint = "초기화된 i를 5 이하일 때까지 돌리도록 <code>for (let i = 1; i <= 5; i++)</code>를 적어줍니다.";
    cheat = 'for (let i = 1; i <= 5; i++) {\n    console.log("반복 횟수: " + i);\n}';
    expectedOutputs = ["반복 횟수: 1", "반복 횟수: 2", "반복 횟수: 3", "반복 횟수: 4", "반복 횟수: 5"];
    evaluator = (code, outputs) => {
      return code.includes("for") && outputs.some(line => line.includes("5"));
    };
    teacherExplanation = "<code>for (let i = 1; i <= 5; i++)</code>는 루프 변수 i를 1부터 5가 될 때까지 1씩 증가시키면서 본문을 5번 반복 실행하라는 명령이란다. 반복적인 코딩 노가다를 단 한 줄로 극적으로 줄여주는 소중한 제어문이니까 꼭 숙지해 두렴!";
  } else if (chapId === "js-functions") {
    desc = "두 수를 곱하여 결과값을 return 하는 <code>multiply(a, b)</code> 함수를 호출하여 콘솔에 띄워 보세요.";
    hint = "함수 내부에 <code>return a * b;</code>를 기술하고 multiply(10, 5)를 출력해 봅니다.";
    cheat = 'function multiply(a, b) {\n    return a * b;\n}\n\nconst result = multiply(10, 5);\nconsole.log("곱셈 결과: " + result);';
    expectedOutputs = ["곱셈 결과: 50"];
    evaluator = (code, outputs) => {
      return code.includes("multiply") && outputs.some(line => line.includes("50"));
    };
    teacherExplanation = "함수 내부에서 연산한 결과값을 바깥으로 꺼내 쓰려면 반드시 <code>return</code> 키워드를 명시해야 한단다. return을 누락하면 <code>undefined</code>라는 허무한 결과만 돌려받게 되니 잊지 말렴!";
  } else if (chapId === "ts-interfaces") {
    desc = "이름(name)과 학년(grade) 정보를 강제하는 <code>Student</code> 인터페이스를 타입 선언해 보세요.";
    hint = "객체의 틀을 짜는 interface Student 형식을 기술합니다.";
    cheat = 'interface Student {\n    name: string;\n    grade: number;\n    phone?: string;\n}\n\nconst std: Student = {\n    name: "이지민",\n    grade: 3\n};\nconsole.log(std.name + " 학생은 " + std.grade + "학년입니다.");';
    expectedOutputs = ["› Student 인터페이스 규격 분석 완료", "  - name: string 속성 검증 성공", "  - grade: number 속성 검증 성공", "이지민 학생은 3학년입니다."];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("interfacestudent") && clean.includes("name:string") && clean.includes("grade:number");
    };
  } else if (chapId === "ts-functions") {
    desc = "함수 <code>greet(name: string)</code>의 반환 타입이 문자열(<code>string</code>)이 되도록 타입 힌트를 부착해 보세요.";
    hint = "함수 매개변수 소괄호 뒤에 <code>: string</code>을 명기해 반환 형식을 제한합니다.";
    cheat = 'function greet(name: string): string {\n    return "안녕하세요, " + name + "님!";\n}\n\nconst welcomeMsg: string = greet("최주원");\nconsole.log(welcomeMsg);';
    expectedOutputs = ["› 함수 greet(name: string): string 반환 시그니처 매핑 완료", "안녕하세요, 최주원님!"];
    evaluator = (code) => {
      return code.includes("): string") || code.includes("):string");
    };
  } else if (chapId === "react-components") {
    desc = "부모가 넘겨준 <code>props.userName</code> 데이터를 자식 컴포넌트가 꺼내서 렌더링하도록 작성해 보세요.";
    hint = "Props 객체를 매개변수로 받아 <code>{props.userName}</code>으로 화면에 매핑합니다.";
    cheat = "function Greeting(props) {\n  return <h3>환영합니다, {props.userName}님!</h3>;\n}";
    expectedOutputs = ["› Virtual DOM 렌더링 완료: <h3>환영합니다, 박민서님!</h3>"];
    evaluator = (code) => {
      return code.includes("props.userName") || code.includes("props['userName']");
    };
  } else if (chapId === "react-usestate") {
    desc = "카운트 값을 1씩 올리기 위해 상태 수정 전용 함수인 <code>setCount(count + 1)</code>를 이벤트 핸들러에 적어 보세요.";
    hint = "버튼 클릭 이벤트 <code>onClick={() => setCount(count + 1)}</code>를 설정합니다.";
    cheat = "<button onClick={() => setCount(count + 1)}>증가</button>";
    expectedOutputs = ["› State 초기값 0 로드 완료, onClick 바인딩 성공", "› 클릭 감지: count 상태가 1로 증가했습니다."];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("setcount(count+1)");
    };
  } else if (chapId === "react-useeffect") {
    desc = "컴포넌트 로드 직후 1회만 콘솔에 마운트 로그를 찍도록 의존성 빈 배열 <code>[]</code>을 훅의 인자로 기술하세요.";
    hint = "<code>useEffect(() => { ... }, [])</code> 형태로 빈 대괄호를 전달해 라이프사이클을 통제합니다.";
    cheat = "useEffect(() => {\n  console.log(\"마운트완료\");\n}, []);";
    expectedOutputs = ["리액트 컴포넌트 마운트 완료!"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("useeffect") && clean.includes(",[]");
    };
  } else if (chapId === "py-variables") {
    desc = "나이에 1을 더한 결과를 문자열로 형변환하는 <code>str(age + 1)</code> 함수를 사용해 출력창에 26을 나타내 보세요.";
    hint = "파이썬 문자열 연산을 위해 정수를 str() 함수로 강제 변환하여 프린트합니다.";
    cheat = "age = 25\nprint(\"내년 나이: \" + str(age + 1))";
    expectedOutputs = ["내년 나이: 26"];
    evaluator = (code, outputs) => {
      return code.includes("str(age") || outputs.some(line => line.includes("26"));
    };
  } else if (chapId === "py-structures") {
    desc = "과일 리스트의 0번째 인덱스 정보인 <code>fruits[0]</code> 요소를 인출해 프린트하세요.";
    hint = "리스트 인덱싱 대괄호(`fruits[0]`)를 활용해 출력합니다.";
    cheat = "print(fruits[0])";
    expectedOutputs = ["사과"];
    evaluator = (code, outputs) => {
      return code.includes("fruits[0]") || outputs.some(line => line.includes("사과"));
    };
  } else if (chapId === "py-loops") {
    desc = "리스트 colors를 순회하기 위해 <code>for color in colors:</code> 반복 선언절을 채워 구동해 보세요.";
    hint = "컬렉션 순회 반복문의 표준 형태인 for-in 구문을 이용합니다.";
    cheat = "for color in colors:\n    print(color)";
    expectedOutputs = ["빨강", "초록", "파랑"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("forcolorincolors:");
    };
  } else if (chapId === "py-functions") {
    desc = "두 인수를 더한 값을 돌려주는 파이썬 <code>def add(a, b):</code> 함수를 선언해 보세요.";
    hint = "def 키워드로 함수를 빌드하고 내부에 return 문을 적어 줍니다.";
    cheat = "def add(a, b):\n    return a + b";
    expectedOutputs = ["Add 함수 실행 결과: 300"];
    evaluator = (code) => {
      return code.includes("def add") && code.includes("return");
    };
  } else if (chapId === "sql-select") {
    desc = "거주 국가가 한국인 고객만 조회 필터링하기 위해 <code>WHERE Country = 'Korea'</code> 조건절을 쿼리에 달아 보세요.";
    hint = "쿼리 마지막 단에 WHERE 필터링을 입력합니다.";
    cheat = "SELECT * FROM Customers WHERE Country = 'Korea';";
    expectedOutputs = ["CustomerID | CustomerName | Country", "---------- | ------------ | -------", "1          | 김철수       | Korea", "3          | 홍길동       | Korea"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("wherecountry='korea'") || clean.includes('wherecountry="korea"');
    };
  } else if (chapId === "sql-dml") {
    desc = "고객 테이블에 신규 행 데이터를 입력하기 위해 <code>INSERT INTO</code> 쿼리를 작성하세요.";
    hint = "INSERT INTO Customers (CustomerName, Country) VALUES ('홍길동', 'Korea') 형식으로 적어봅니다.";
    cheat = "INSERT INTO Customers (CustomerName, Country) VALUES ('홍길동', 'Korea');";
    expectedOutputs = ["› (1 행이 성공적으로 삽입되었습니다. 임시 테이블 갱신 완료)"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("insertinto") && clean.includes("customers");
    };
  } else if (chapId === "sql-join") {
    desc = "Orders 테이블과 Customers 테이블을 외래키 ID 조건으로 결합하는 <code>INNER JOIN</code> 명령어를 써보세요.";
    hint = "ON 기준키 비교 구문 `Orders.CustomerID = Customers.CustomerID`를 지정합니다.";
    cheat = "INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID";
    expectedOutputs = ["OrderID | CustomerName", "------- | ------------", "10248   | 김철수", "10249   | Alice Smith"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("innerjoin") && clean.includes("on");
    };
  } else if (chapId === "sql-groupby") {
    desc = "고객들의 국가별 분포 요약을 위해 쿼리 최하단에 <code>GROUP BY Country</code> 요약 절을 입력하세요.";
    hint = "국가명을 기준으로 그룹핑 연산을 지정합니다.";
    cheat = "SELECT Country, COUNT(CustomerID) FROM Customers GROUP BY Country;";
    expectedOutputs = ["Country | COUNT(CustomerID)", "------- | -----------------", "Korea   | 2", "USA     | 1"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("groupbycountry");
    };
  } else if (chapId === "c-control") {
    desc = "변수 score가 80 이상인지 판별하는 C언어 조건문 <code>if (score >= 80)</code> 조건을 작성하세요.";
    hint = "괄호 안에 비교 연산식을 완성하여 합격 통보 구문을 실행시킵니다.";
    cheat = "if (score >= 80) { printf(\"합격\\n\"); }";
    expectedOutputs = ["합격"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("if(score>=80)");
    };
  } else if (chapId === "c-arrays") {
    desc = "정수형 numbers 배열에서 2번째 원소인 <code>numbers[1]</code>을 printf의 인자로 지정하여 20이 찍히도록 해보세요.";
    hint = "배열의 인덱스는 0부터 시작하므로 2번째는 index 1입니다.";
    cheat = "printf(\"%d\", numbers[1]);";
    expectedOutputs = ["20"];
    evaluator = (code) => {
      return code.includes("numbers[1]");
    };
  } else if (chapId === "c-structures") {
    desc = "Person 구조체 인스턴스인 p1을 생성하며 값('홍길동', 30)을 한꺼번에 정적 할당해 보세요.";
    hint = "중괄호를 이용해 `struct Person p1 = {\"홍길동\", 30};` 과 같이 입력합니다.";
    cheat = "struct Person p1 = {\"홍길동\", 30};";
    expectedOutputs = ["이름: 홍길동, 나이: 30"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("structpersonp1") || clean.includes("p1={\"홍길동\",30}");
    };
  } else if (chapId === "git-states") {
    desc = "변경된 index.html 파일을 Staging Area 영역으로 올리기 위한 깃 명령어 <code>git add index.html</code>을 실행해 보세요.";
    hint = "add 액션을 타겟 파일명과 함께 기재합니다.";
    cheat = "git add index.html";
    expectedOutputs = ["› Staged changes: c:/Users/USER/Desktop/교육용/index.html"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("gitaddindex.html");
    };
  } else if (chapId === "git-log-reset") {
    desc = "과거 커밋 내역 로그들을 한 줄 포맷팅 형식으로 정갈하게 보여주는 <code>git log --oneline</code>을 수행해 보세요.";
    hint = "로그 조회 명령어 뒤에 한줄 옵션을 덧붙입니다.";
    cheat = "git log --oneline";
    expectedOutputs = ["1a2b3c4 (HEAD -> master) Fix navbar styling", "7e9a8f2 Initial commit"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("gitlog--oneline");
    };
  } else if (chapId === "git-branch-merge") {
    desc = "독립 브랜치 <code>feature/login</code>을 생성함과 동시에 해당 브랜치 공간으로 즉시 텔레포트 이동하세요.";
    hint = "checkout 명령어에 `-b` 플래그를 달아서 이동합니다.";
    cheat = "git checkout -b feature/login";
    expectedOutputs = ["Switched to a new branch 'feature/login'"];
    evaluator = (code) => {
      const clean = code.replace(/\s+/g, "").toLowerCase();
      return clean.includes("gitcheckout-bfeature/login");
    };
  } else {
    // Default fallback modes
    if (mode === "htmlmixed") {
      desc = "태그 안의 제목 글자를 나만의 인사말(예: <code>안녕하세요 왕초보개발자</code>)로 자유롭게 고쳐 타이핑해 보세요!";
      hint = "<code>&lt;h1&gt;안녕하세요 왕초보개발자&lt;/h1&gt;</code> 형태로 타이핑 후, 우측의 브라우저 화면이 실시간으로 갱신되는지 관찰합니다.";
      cheat = "<h1>안녕하세요 왕초보개발자</h1>\n<p>HTML 가이드 실습 미션을 성공적으로 수행했습니다!</p>";
      evaluator = (code, outputs) => {
        const clean = code.replace(/\s+/g, "").toLowerCase();
        return clean.includes("안녕하세요") || clean.includes("왕초보");
      };
    } else if (mode === "python") {
      desc = "사칙연산 출력문 <code>print(10 + 20)</code>을 찾아, 50과 100을 더하는 계산식(<code>print(50 + 100)</code>)으로 변경하여 입력해 보세요.";
      hint = "<code>print(50 + 100)</code>을 입력하여 우측 가상 출력창에 계산된 합 150이 나오게 합니다.";
      cheat = "print(50 + 100)";
      evaluator = (code, outputs) => {
        const clean = code.replace(/\s+/g, "");
        return clean.includes("print(50+100)") || outputs.some(line => line.includes("150"));
      };
    } else if (mode === "text/x-sql") {
      desc = "고객 정보 데이터베이스 테이블 Customers 목록 전체를 추출하는 쿼리 <code>SELECT * FROM Customers</code>를 적고 실행해 보세요!";
      hint = "에디터 전체 코드를 지우고 <code>SELECT * FROM Customers</code>를 입력해 테이블 결과 갱신을 확인합니다.";
      cheat = "SELECT * FROM Customers";
      evaluator = (code, outputs) => {
        const clean = code.replace(/\s+/g, "").toLowerCase();
        return clean.includes("select*fromcustomers");
      };
    } else if (mode === "javascript") {
      desc = "콘솔 출력 함수 <code>console.log()</code>의 괄호 안에 나만의 메시지(예: <code>코딩 공부 시작</code>)를 적어 가상 콘솔 로그를 직접 띄워 보세요.";
      hint = "<code>console.log('코딩 공부 시작')</code> 형태로 적으면 우측 검은색 콘솔창에 실시간으로 메시지가 인출됩니다.";
      cheat = "console.log('코딩 공부 시작')";
      evaluator = (code, outputs) => {
        return outputs.length > 0 && outputs.some(line => !line.includes("실행 완료") && line.trim().length > 0);
      };
    } else {
      desc = "출력 구문 텍스트를 나만의 인사말(예: <code>Hello</code>)로 수정하여, 우측 결과창에 가상 실행 콘솔 결과가 업데이트되게 만드세요.";
      hint = "출력함수(<code>printf</code>, <code>System.out.println</code> 등) 괄호 안의 문자열을 입맛대로 수정하고 실행 ❯ 버튼을 누릅니다.";
      
      if (mode === "text/x-csrc") cheat = '#include <stdio.h>\nint main() {\n    printf("Hello World!\\n");\n    return 0;\n}';
      else if (mode === "text/x-c++src") cheat = '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello C++!" << endl;\n    return 0;\n}';
      else if (mode === "text/x-java") cheat = 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java World!");\n    }\n}';
      else if (mode === "text/x-csharp") cheat = 'using System;\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello C# Console!");\n    }\n}';
      else if (mode === "text/x-go") cheat = 'package main\nimport "fmt"\nfunc main() {\n    fmt.Println("Hello Golang!")\n}';
      else if (mode === "rust") cheat = 'fn main() {\n    println!("Hello, Rust safety world!");\n}';

      evaluator = (code, outputs) => {
        return outputs.length > 0 && !outputs[0].includes("실행 완료");
      };
    }
  }

  // --- Theory-based Auto Mission Generator (이론 기반 동적 실습 합성기) ---
  if (!FALLBACK_MISSIONS[chapId] && activeChapter && activeChapter.theoryHTML) {
    const chapTitle = activeChapter.title;
    
    // Parse the theory HTML to extract the first code example
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = activeChapter.theoryHTML;
    const firstCodeEl = tempDiv.querySelector("pre code, p code");
    const extractedCode = firstCodeEl ? firstCodeEl.textContent.trim() : "";
    
    if (extractedCode && (desc.includes("코드를 임의로 수정") || desc.includes("출력 구문 텍스트"))) {
      const summaryCode = extractedCode.split('\n')[0].replace(/</g, "&lt;").replace(/>/g, "&gt;");
      desc = `본문 단원의 핵심 예제 코드인 <code>${summaryCode}</code>를 학습하고 알맞게 작성해 보세요.`;
      hint = `에디터에 <code>${summaryCode}</code> 문구를 채우고 우측의 실행 결과를 관찰해 보세요.`;
      cheat = extractedCode;
      
      // Dynamic Evaluator: Checks if the user's code contains the core keywords/structure of the target code
      evaluator = (code) => {
        const cleanCode = code.replace(/\s+/g, "").toLowerCase();
        const cleanTarget = extractedCode.replace(/\s+/g, "").toLowerCase();
        if (cleanCode.length > 5 && (cleanTarget.includes(cleanCode) || cleanCode.includes(cleanTarget))) return true;
        
        // Match base keywords
        const keywords = extractedCode.split(/[\s.(),{}<>="'/\\]+/i).filter(w => w.length > 2 && !w.includes("<") && !w.includes(">"));
        if (keywords.length > 0) {
          const checkKeywords = keywords.slice(0, 3);
          return checkKeywords.every(kw => code.toLowerCase().includes(kw.toLowerCase()));
        }
        return true;
      };
      
      // Dynamic Simulated Outputs
      if (expectedOutputs.length === 0) {
        if (mode === "text/x-sql") {
          expectedOutputs = ["› 쿼리가 성공적으로 수행되었습니다.", "› (결과 테이블 로드 완료)"];
        } else if (mode === "python") {
          expectedOutputs = ["› 파이썬 가상 실행기 결과:", "› 실행 정상 완료 (리턴 코드 0)"];
        } else if (mode === "htmlmixed") {
          expectedOutputs = [];
        } else {
          expectedOutputs = ["› 가상 컴파일 및 실행 결과:", "› Process finished with exit code 0"];
        }
      }
    }
  }

  // Default fallback explanation if not set
  if (!teacherExplanation) {
    teacherExplanation = `이 단원은 <strong>${activeChapter.title}</strong> 미션을 공부하는 영역이란다. 힌트인 <em>"${hint}"</em>을 짚어보면서, 선생님이 채워준 예시 코드가 어떻게 기동되는지 우측의 실행 결과를 통해 한 줄 한 줄 찬찬히 눈으로 짚어 보렴!`;
  }

  currentMission = {
    mode: mode,
    filename: filename,
    desc: desc,
    hint: hint,
    cheatCode: (defaultCode && defaultCode.trim().length > 0) ? defaultCode : cheat,
    evaluator: evaluator,
    teacherExplanation: teacherExplanation,
    expectedOutputs: expectedOutputs,
    completed: false
  };

  // UI Reset
  document.getElementById("mission-desc").innerHTML = desc;
  document.getElementById("mission-hint").innerHTML = hint;
  
  const expBox = document.getElementById("teacher-explanation-box");
  if (expBox) expBox.style.display = "none";
  
  const badge = document.getElementById("mission-status-badge");
  badge.textContent = "도전 중 ⚔️";
  badge.className = "mission-status-badge pending";
}

// evaluateMission: 성공 여부를 반환(true/false)하며 뱃지와 콘솔을 업데이트
function evaluateMission(code, outputs) {
  if (!currentMission) return false;

  const sanitizedCode = code.replace(/⇒/g, "=>");

  // 빈칸(___)이 남아있으면 "아직 미완성" 상태로 채점 불가
  if (sanitizedCode.includes("___")) {
    const badge = document.getElementById("mission-status-badge");
    if (badge) { badge.textContent = "도전 중 ⚔️"; badge.className = "mission-status-badge pending"; }
    return false;
  }

  let isSuccess = currentMission.evaluator(sanitizedCode, outputs);

  // 2중 검증: expectedOutputs가 설정된 챕터는
  // 실제 콘솔 출력에 핵심 기대값이 포함되어야 최종 성공
  if (isSuccess && currentMission.expectedOutputs && currentMission.expectedOutputs.length > 0) {
    const firstExpected = currentMission.expectedOutputs[0]
      .replace(/^[›>]\s*/, "").trim().toLowerCase();
    const outputsText = outputs.map(o => o.replace(/^[›>]\s*/, "").trim().toLowerCase()).join(" ");
    const keyCheck = firstExpected.slice(0, 20);
    if (keyCheck.length > 3 && !outputsText.includes(keyCheck)) {
      isSuccess = false;
    }
  }

  const badge = document.getElementById("mission-status-badge");

  if (isSuccess) {
    currentMission.completed = true;
    if (badge) {
      badge.textContent = "성공 👑";
      badge.className = "mission-status-badge success";
    }
    // 성공 라인 추가 (중복 방지)
    if (activeLangMode !== "htmlmixed") {
      const consoleLines = elOverlayConsole.querySelectorAll(".console-line");
      const alreadyHasSuccess = Array.from(consoleLines).some(el => el.textContent.includes("미션 성공"));
      if (!alreadyHasSuccess) {
        const successLine = document.createElement("div");
        successLine.className = "console-line";
        successLine.style.color = "#10b981";
        successLine.style.fontWeight = "bold";
        successLine.innerHTML = "› 🎉 미션 성공! 코딩 퀘스트를 완료했습니다. 🎓";
        elOverlayConsole.appendChild(successLine);
      }
    }
    return true;
  } else {
    // 오답 — 뱃지를 도전 중으로 리셋
    currentMission.completed = false;
    if (badge) {
      badge.textContent = "도전 중 ⚔️";
      badge.className = "mission-status-badge pending";
    }
    return false;
  }
}

// =====================================================
// ===== 타입 B: 가상 터미널 시뮬레이터 시스템 =====
// =====================================================
let terminalState = {
  courseId: "",
  missionIdx: 0,
  completedCount: 0,
  data: null
};

function switchToTerminalMode(courseId) {
  document.getElementById("overlay-workspace-code").style.display = "none";
  document.getElementById("overlay-workspace-quiz").style.display = "none";
  document.getElementById("overlay-workspace-terminal").style.display = "flex";
  document.getElementById("btn-run-code").style.display = "none";
  document.getElementById("btn-toggle-mission").style.display = "none";
}

function switchToQuizMode(courseId) {
  document.getElementById("overlay-workspace-code").style.display = "none";
  document.getElementById("overlay-workspace-terminal").style.display = "none";
  document.getElementById("overlay-workspace-quiz").style.display = "flex";
  document.getElementById("btn-run-code").style.display = "none";
  document.getElementById("btn-toggle-mission").style.display = "none";
}

function switchToCodeMode() {
  document.getElementById("overlay-workspace-code").style.display = "flex";
  document.getElementById("overlay-workspace-terminal").style.display = "none";
  document.getElementById("overlay-workspace-quiz").style.display = "none";
  document.getElementById("btn-run-code").style.display = "";
  document.getElementById("btn-toggle-mission").style.display = "";
}

function setupTerminalMission(courseId) {
  const data = TERMINAL_DATA[courseId];
  if (!data) return;

  terminalState = { courseId, missionIdx: 0, completedCount: 0, data };

  switchToTerminalMode(courseId);

  document.getElementById("terminal-title").textContent = data.title;
  document.getElementById("terminal-prompt").textContent = data.prompt;

  const activeCourse = TEXTBOOK[activeCourseIdx];
  const chapTitle = activeCourse && activeCourse.chapters[activeChapterIdx] ? activeCourse.chapters[activeChapterIdx].title : "";
  
  const output = document.getElementById("terminal-output");
  output.innerHTML = `<div class="t-info">[${chapTitle}] 챕터 실습 환경입니다.<br>${data.welcomeMsg.replace(/\n/g, "<br>")}</div><br>`;

  updateTerminalMission();

  const input = document.getElementById("terminal-input");
  input.value = "";
  input.focus();

  // 기존 이벤트 제거 후 재등록
  const newInput = input.cloneNode(true);
  input.parentNode.replaceChild(newInput, input);
  newInput.focus();
  newInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleTerminalInput(newInput.value);
  });

  // 정답 보기 버튼
  const hintBtn = document.getElementById("btn-terminal-hint");
  const newHintBtn = hintBtn.cloneNode(true);
  hintBtn.parentNode.replaceChild(newHintBtn, hintBtn);
  newHintBtn.addEventListener("click", showTerminalAnswer);
}

function updateTerminalMission() {
  const { data, missionIdx } = terminalState;
  if (!data || missionIdx >= data.missions.length) return;

  const mission = data.missions[missionIdx];
  document.getElementById("terminal-mission-desc").innerHTML = mission.desc;
  document.getElementById("terminal-mission-hint").innerHTML = mission.hint;

  const total = data.missions.length;
  const completed = terminalState.completedCount;
  document.getElementById("terminal-progress-label").textContent = `${completed} / ${total} 완료`;
  document.getElementById("terminal-progress-fill").style.width = `${Math.round((completed / total) * 100)}%`;

  const badge = document.getElementById("terminal-status-badge");
  badge.textContent = "도전 중 ⚔️";
  badge.className = "mission-status-badge pending";
}

function handleTerminalInput(inputVal) {
  const input = document.getElementById("terminal-input");
  const output = document.getElementById("terminal-output");
  const { data, missionIdx } = terminalState;

  if (!inputVal.trim()) return;
  input.value = "";

  const mission = data.missions[missionIdx];
  const prompt = data.prompt;

  // 명령어 에코
  const cmdLine = document.createElement("div");
  cmdLine.innerHTML = `<span class="t-dim">${prompt}</span><span class="t-cmd">${inputVal}</span>`;
  output.appendChild(cmdLine);

  // 정답 검사 (앞뒤 공백, 대소문자 무시)
  const normalizeCmd = (s) => s.trim().replace(/\s+/g, " ");
  const isCorrect = normalizeCmd(inputVal).toLowerCase() === normalizeCmd(mission.answer).toLowerCase();

  if (isCorrect) {
    // 출력 표시
    if (mission.output) {
      const outLine = document.createElement("div");
      outLine.innerHTML = mission.output.split("\n").map(l => `<div class="t-info">${l}</div>`).join("");
      output.appendChild(outLine);
    }
    const okLine = document.createElement("div");
    okLine.className = "t-ok";
    okLine.textContent = mission.successMsg;
    output.appendChild(okLine);
    output.appendChild(document.createElement("br"));

    terminalState.missionIdx++;
    terminalState.completedCount++;

    const badge = document.getElementById("terminal-status-badge");

    if (terminalState.missionIdx >= data.missions.length) {
      // 전체 완료!
      badge.textContent = "완료 👑";
      badge.className = "mission-status-badge success";
      document.getElementById("terminal-progress-fill").style.width = "100%";
      document.getElementById("terminal-progress-label").textContent = `${data.missions.length} / ${data.missions.length} 완료`;
      const doneMsg = document.createElement("div");
      doneMsg.style.color = "#fbbf24";
      doneMsg.style.fontWeight = "bold";
      doneMsg.style.marginTop = "12px";
      doneMsg.innerHTML = "🎉 모든 터미널 퀘스트를 완료했습니다! 수고했어요. 🏆";
      output.appendChild(doneMsg);
    } else {
      setTimeout(() => updateTerminalMission(), 400);
    }
  } else {
    // 오답
    const errLine = document.createElement("div");
    errLine.className = "t-err";
    errLine.textContent = `❌ '${inputVal}'는 올바른 명령어가 아닙니다. 왼쪽 힌트를 참고해 보세요!`;
    output.appendChild(errLine);
    output.appendChild(document.createElement("br"));
  }

  // 스크롤 최하단
  output.scrollTop = output.scrollHeight;
  document.getElementById("terminal-input").focus();
}

function showTerminalAnswer() {
  const { data, missionIdx } = terminalState;
  if (!data || missionIdx >= data.missions.length) return;
  const answer = data.missions[missionIdx].answer;
  const input = document.getElementById("terminal-input");
  input.value = answer;
  input.focus();
}

// =====================================================
// ===== 타입 D: 객관식 퀴즈 시스템 =====
// =====================================================
let quizState = {
  courseId: "",
  questions: [],
  current: 0,
  score: 0,
  answered: false
};

function setupQuizMission(courseId) {
  const questions = QUIZ_DATA[courseId];
  if (!questions) return;

  quizState = { courseId, questions, current: 0, score: 0, answered: false };
  switchToQuizMode(courseId);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const { questions, current } = quizState;
  const q = questions[current];
  const total = questions.length;

  document.getElementById("quiz-q-number").textContent = `Q${current + 1}`;
  document.getElementById("quiz-question-text").textContent = q.q;
  document.getElementById("quiz-progress-label").textContent = `문제 ${current + 1} / ${total}`;
  document.getElementById("quiz-progress-fill").style.width = `${Math.round(((current + 1) / total) * 100)}%`;
  document.getElementById("quiz-score").textContent = quizState.score;
  document.getElementById("quiz-feedback-box").style.display = "none";
  document.getElementById("btn-quiz-next").style.display = "none";
  document.getElementById("btn-quiz-finish").style.display = "none";
  
  const activeCourse = TEXTBOOK[activeCourseIdx];
  const chapTitle = activeCourse && activeCourse.chapters[activeChapterIdx] ? activeCourse.chapters[activeChapterIdx].title : "개념";
  document.getElementById("quiz-learn-point").innerHTML = `<span style="color:#94a3b8; font-size:0.85em;">[${chapTitle}]</span><br><br>💬 <b>힌트:</b> ${q.hint || "이 문제의 핵심 키워드를 잘 생각해보세요!"}`;

  const grid = document.getElementById("quiz-options-grid");
  grid.innerHTML = "";
  quizState.answered = false;

  const labels = ["A", "B", "C", "D"];
  q.opts.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.innerHTML = `<strong>${labels[idx]}.</strong> ${opt}`;
    btn.dataset.idx = idx;
    btn.onclick = () => selectQuizAnswer(idx, btn);
    grid.appendChild(btn);
  });
}

function selectQuizAnswer(selectedIdx, clickedBtn) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.current];
  const isCorrect = selectedIdx === q.ans;

  // 모든 옵션 disabled
  document.querySelectorAll(".quiz-option").forEach(btn => {
    btn.classList.add("answered");
    if (parseInt(btn.dataset.idx) === q.ans) btn.classList.add("correct");
  });

  if (!isCorrect) {
    clickedBtn.classList.add("wrong");
  } else {
    quizState.score += 10;
    document.getElementById("quiz-score").textContent = quizState.score;
  }

  // 피드백
  const feedbackBox = document.getElementById("quiz-feedback-box");
  const feedbackText = document.getElementById("quiz-feedback-text");
  feedbackBox.style.display = "block";
  feedbackBox.className = "quiz-feedback-box" + (isCorrect ? "" : " wrong-feedback");
  feedbackText.innerHTML = (isCorrect ? "✅ 정답! " : "❌ 오답. ") + q.exp;

  const badge = document.getElementById("quiz-status-badge");

  const isLast = quizState.current >= quizState.questions.length - 1;
  if (isLast) {
    document.getElementById("btn-quiz-finish").style.display = "inline-block";
  } else {
    document.getElementById("btn-quiz-next").style.display = "inline-block";
  }

  if (isCorrect && !isLast) {
    badge.textContent = "도전 중 ⚔️";
    badge.className = "mission-status-badge pending";
  }
}

function nextQuizQuestion() {
  quizState.current++;
  renderQuizQuestion();
}

function finishQuiz() {
  const { score, questions } = quizState;
  const total = questions.length * 10;
  const pct = Math.round((score / total) * 100);

  const badge = document.getElementById("quiz-status-badge");
  badge.textContent = "완료 👑";
  badge.className = "mission-status-badge success";

  let grade = "🏆 완벽합니다!";
  if (pct < 100) grade = "🎯 훌륭해요!";
  if (pct < 70)  grade = "📚 조금 더 연습해 보세요!";
  if (pct < 50)  grade = "💪 다시 도전해 보세요!";

  document.getElementById("quiz-main-panel").innerHTML = `
    <div class="quiz-result-screen">
      <h2>${grade}</h2>
      <div class="result-score">${score} / ${total}</div>
      <p>정답률 ${pct}% · ${questions.length}문제 중 ${Math.round(score/10)}문제 정답</p>
      <button class="btn-quiz-retry" onclick="setupQuizMission('${quizState.courseId}')">
        🔄 다시 풀기
      </button>
    </div>
  `;
}

// =====================================================
// ===== 과목 타입 라우터: tryExample 호출 전 분기 =====
// =====================================================
function getCourseType() {
  const activeCourse = TEXTBOOK[activeCourseIdx];
  if (!activeCourse) return "A";
  return COURSE_TYPE_MAP[activeCourse.courseId] || "A";
}

// tryExample 함수를 타입 인식 버전으로 래핑
const _originalTryExample = window.tryExample;
window.tryExample = function(btnElement, mode, filename) {
  const courseType = getCourseType();

  if (courseType === "B") {
    const activeCourse = TEXTBOOK[activeCourseIdx];
    const courseId = activeCourse ? activeCourse.courseId : "";
    elEditorOverlay.classList.add("open");
    setupTerminalMission(courseId);
    return;
  }

  if (courseType === "D") {
    const activeCourse = TEXTBOOK[activeCourseIdx];
    const courseId = activeCourse ? activeCourse.courseId : "";
    elEditorOverlay.classList.add("open");
    setupQuizMission(courseId);
    return;
  }

  // 타입 A: 기존 코드 에디터 방식
  switchToCodeMode();
  _originalTryExample(btnElement, mode, filename);
};
