// =============================
// 상태
// =============================
let selectedTopic = "";
let selectedProduct = "";

// =============================
// 쇼츠 주제
// =============================
const topics = [
  "아이폰 신제품 반응",
  "요즘 쇼츠에서 터지는 영상",
  "쿠팡에서 갑자기 잘 팔리는 제품",
  "사람들이 몰래 쓰는 가성비템"
];

// =============================
// 주제별 상품 매핑
// =============================
const productMap = {
  "아이폰 신제품 반응": [
    "맥세이프 충전기",
    "아이폰 케이스",
    "보조배터리",
    "무선 충전 스탠드",
    "강화유리 필름"
  ],
  "요즘 쇼츠에서 터지는 영상": [
    "삼각대",
    "무선 마이크",
    "LED 촬영 조명",
    "스마트폰 짐벌",
    "링라이트"
  ],
  "쿠팡에서 갑자기 잘 팔리는 제품": [
    "무선 청소기",
    "에어프라이어",
    "캠핑 랜턴",
    "전동 칫솔",
    "공기청정기"
  ],
  "사람들이 몰래 쓰는 가성비템": [
    "다용도 수납함",
    "미니 가습기",
    "USB 멀티탭",
    "실리콘 조리도구",
    "차량용 거치대"
  ]
};

// =============================
// ① 주제 렌더링
// =============================
function loadTopics() {
  const topicBox = document.getElementById("topics");
  topicBox.innerHTML = "";

  topics.forEach(topic => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerText = topic;

    div.onclick = () => {
      selectedTopic = topic;
      highlightSelected(topicBox, div);
      renderProducts(topic);
    };

    topicBox.appendChild(div);
  });

  showProductHint();
}

// =============================
// 선택 강조
// =============================
function highlightSelected(container, selectedDiv) {
  [...container.children].forEach(el => {
    el.style.background = "#fff";
  });
  selectedDiv.style.background = "#dbe9ff";
}

// =============================
// 상품 안내
// =============================
function showProductHint() {
  document.getElementById("products").innerHTML =
    `<div style="font-size:12px;color:#777;padding:8px;">
      ⬆ 쇼츠 주제를 먼저 선택하세요
    </div>`;
}

// =============================
// ② 주제별 상품 표시
// =============================
function renderProducts(topic) {
  const productBox = document.getElementById("products");
  productBox.innerHTML = "";

  const products = productMap[topic] || [];

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerText = product;

    div.onclick = () => {
      selectedProduct = product;
      highlightSelected(productBox, div);
      generateScript();
    };

    productBox.appendChild(div);
  });
}

// =============================
// ③ 대본 생성
// =============================
function generateScript() {
  if (!selectedTopic || !selectedProduct) return;

  const script =
`요즘 "${selectedTopic}" 때문에
"${selectedProduct}" 많이 보셨을 거예요.

저도 직접 써봤는데
처음엔 그냥 평범할 줄 알았습니다.

근데 써보니까
왜 이 제품이 선택되는지 바로 이해되더라고요.
사용은 간단한데 체감 만족도가 높았습니다.

특히 일상에서 쓰기 좋고
가격 대비 성능도 괜찮아서
요즘 관심 받는 이유가 분명해 보였습니다.

비슷한 제품 고민 중이라면
한 번쯤 비교해보셔도 좋겠습니다.`;

  document.getElementById("scriptBox").innerText = script;
}

// =============================
// 시작
// =============================
loadTopics();