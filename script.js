const sectionLinks = document.querySelectorAll("[data-section-target]");
const sections = document.querySelectorAll(".content-flow .section, .site-footer.section");
const detailButtons = document.querySelectorAll("[data-detail]");
const modal = document.getElementById("section-modal");
const modalContent = document.getElementById("modal-content");
const closeButtons = document.querySelectorAll("[data-modal-close]");

const detailData = {
  about: {
    title: "AI 연구자로 성장하는 방향",
    body: [
      "현재 학부 과정에서 머신러닝, 데이터 분석, 컴퓨터 비전 중심의 기초를 쌓고 있으며, 대학원 진학 이후 연구 주제를 구체화하는 것을 목표로 하고 있습니다.",
      "관심사는 의료 AI와 보안 AI입니다. 모델 구현 자체뿐 아니라 데이터 특성, 평가 방식, 모델 판단 근거를 함께 이해하는 연구자로 성장하는 데 초점을 두고 있습니다.",
    ],
    points: [
      "의료 데이터와 보안 데이터처럼 해석이 중요한 문제에 관심",
      "실험 결과를 단순 정확도가 아니라 한계와 근거까지 분석하는 방향 지향",
      "석사과정 진학을 위한 연구 경험과 구현 역량 축적 중",
    ],
  },
  "medical-ai": {
    title: "Medical AI",
    body: [
      "골격, 근육 등 인체 구조 데이터를 활용해 질환 분석, 움직임 이해, 구조적 이상 탐지에 적용할 수 있는 AI 모델에 관심을 두고 있습니다.",
    ],
    points: [
      "인체 구조 데이터 기반 특징 추출",
      "영상 또는 정형 데이터와 머신러닝 모델의 결합",
      "의료 현장에서 설명 가능한 예측 결과 제공",
    ],
  },
  "security-ai": {
    title: "Security AI",
    body: [
      "악성 문서 탐지처럼 자동화된 판단과 판단 근거가 함께 필요한 보안 문제에 관심이 있습니다. 문서의 내용, 구조, 객체 관계, 메타데이터를 함께 분석하는 방향을 탐색하고 있습니다.",
    ],
    points: [
      "악성 여부 예측과 근거 제시를 함께 고려",
      "문서 내부 구조와 객체 기반 특징 설계",
      "보안 위협 판단 자동화 연구 방향 탐색",
    ],
  },
  "data-analysis": {
    title: "Machine Learning Data Analysis",
    body: [
      "데이터 전처리, 특징 선택, 모델 평가를 통해 실제 문제에서 머신러닝 모델이 어디까지 신뢰 가능한지 분석하는 데 관심이 있습니다.",
    ],
    points: [
      "NumPy, pandas 기반 데이터 정리",
      "scikit-learn 기반 분류와 예측 모델 실험",
      "성능 지표와 오류 사례 분석",
    ],
  },
  "explainable-ai": {
    title: "Explainable AI",
    body: [
      "AI 모델이 어떤 특징을 근거로 판단했는지 설명하는 과정은 의료와 보안처럼 신뢰가 중요한 분야에서 특히 중요하다고 보고 있습니다.",
    ],
    points: [
      "모델 예측 결과의 해석 가능성 탐색",
      "성능과 설명 가능성 사이의 균형 고려",
      "사용자가 판단 근거를 이해할 수 있는 결과 제시",
    ],
  },
  education: {
    title: "Education",
    body: [
      "조선대학교 인공지능공학과에 2023학년도 입학했으며, 현재 AI 연구와 대학원 진학을 염두에 두고 전공 과목과 개인 프로젝트를 병행하고 있습니다.",
    ],
    points: [
      "University: Chosun University",
      "Department: Artificial Intelligence Engineering",
      "GPA: 4.097 / 4.5",
    ],
  },
  lab: {
    title: "Sensor Fusion AI Lab",
    body: [
      "2023년도에 조선대학교 인공지능공학과 Sensor Fusion AI 연구실 학부 연구생으로 참여하며 연구실 환경과 실험 흐름을 경험했습니다.",
    ],
    points: [
      "연구 주제 탐색과 관련 자료 조사 경험",
      "AI 실험을 관리하고 결과를 해석하는 과정 이해",
      "대학원 연구 트랙에 대한 관심 구체화",
    ],
  },
  competition: {
    title: "DrivenData Conser-vision",
    body: [
      "해외 AI 경진대회에서 EfficientNet-B0 기반 이미지 분류 모델을 활용해 데이터 전처리, 학습, 결과 분석 과정을 수행했습니다.",
    ],
    points: [
      "EfficientNet-B0 기반 이미지 분류",
      "대회 데이터셋 구조 파악과 학습 파이프라인 구성",
      "실험 결과를 바탕으로 모델 성능과 한계 분석",
    ],
  },
  lecture: {
    title: "AI Software Career Lecture",
    body: [
      "전남고등학교 후배들을 대상으로 AI와 소프트웨어 분야 진로 탐색 강연을 진행했습니다. 전공 선택, 학습 방향, AI 분야의 실제 활용 가능성을 공유했습니다.",
    ],
    points: [
      "AI 전공과 진로 방향 소개",
      "후배 대상 학습 경험 공유",
      "기술 내용을 쉽게 설명하는 커뮤니케이션 경험",
    ],
  },
  conservation: {
    title: "Conser-vision Image Classification",
    body: [
      "EfficientNet-B0 모델을 활용한 이미지 분류 프로젝트입니다. 경진대회 환경에서 모델을 학습하고 성능을 분석하며 컴퓨터 비전 실험 흐름을 익혔습니다.",
    ],
    points: [
      "이미지 데이터 전처리",
      "EfficientNet-B0 모델 학습",
      "분류 결과 분석과 실험 관리",
    ],
  },
  "stock-ai": {
    title: "Stock Price Prediction AI",
    body: [
      "기술지표 기반 주가 데이터를 활용해 가격 예측과 방향성 분석을 수행한 프로젝트입니다. 금융 데이터의 불확실성과 모델 평가의 한계를 함께 분석했습니다.",
    ],
    points: [
      "기술지표 기반 특성 구성",
      "머신러닝 예측 모델 적용",
      "성능 지표와 예측 한계 분석",
    ],
  },
  "malware-doc": {
    title: "Malicious Document Detection",
    body: [
      "문서 콘텐츠, 구조, 객체 관계, 메타데이터를 통합해 악성 여부를 판단하는 보안 AI 모델 아이디어입니다.",
    ],
    points: [
      "악성 판단 확률과 판단 근거 동시 제시",
      "문서 내부 구조 기반 특징 설계",
      "설명 가능한 보안 AI 연구 방향 탐색",
    ],
  },
  programming: {
    title: "Programming",
    body: ["Python을 중심으로 AI 실험과 데이터 분석 코드를 작성하고 있으며, C/C++ 기초도 함께 학습했습니다."],
    points: ["Python: Intermediate", "C/C++: Basic", "알고리즘 문제 풀이와 실험 코드 작성 경험"],
  },
  "ai-ml": {
    title: "AI / ML",
    body: ["scikit-learn 기반 머신러닝 실험과 PyTorch 기반 딥러닝 기초를 학습하고 있습니다."],
    points: ["scikit-learn: Intermediate", "PyTorch: Basic", "PCA/LDA, Feature Selection, Model Evaluation"],
  },
  "analysis-skill": {
    title: "Data Analysis Skills",
    body: ["NumPy, pandas, matplotlib을 활용해 데이터를 정리하고 시각화하며 모델 평가 결과를 분석합니다."],
    points: ["NumPy, pandas: Basic", "matplotlib: Basic - Intermediate", "데이터 전처리와 성능 분석"],
  },
  tools: {
    title: "Web / Tools",
    body: ["GitHub Pages 기반 포트폴리오 배포와 VS Code, WSL/Ubuntu 환경을 활용한 개발 작업을 경험하고 있습니다."],
    points: ["HTML, CSS, React: Basic", "Git, GitHub, WSL/Ubuntu: Basic", "VS Code: Intermediate"],
  },
  contact: {
    title: "Contact",
    body: ["연구, 프로젝트 협업, 대학원 진학 관련 논의를 위해 아래 연락처로 연락할 수 있습니다."],
    points: ["Email: yeomjaesun17430@gmail.com", "Instagram: yeom_js__"],
  },
};

function setActiveLink(sectionId) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.sectionTarget === sectionId);
  });
}

function buildDetail(detail) {
  const points = detail.points.map((point) => `<li>${point}</li>`).join("");
  const body = detail.body.map((paragraph) => `<p>${paragraph}</p>`).join("");

  return `
    <div class="modal-detail">
      <h2 id="modal-title">${detail.title}</h2>
      ${body}
      <ul>${points}</ul>
    </div>
  `;
}

function openDetailModal(detailId) {
  const detail = detailData[detailId];

  if (!detail || !modal || !modalContent) {
    return;
  }

  modalContent.innerHTML = buildDetail(detail);
  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeModal() {
  if (!modal || !modalContent) {
    return;
  }

  modal.hidden = true;
  modalContent.replaceChildren();
  document.body.classList.remove("modal-open");
}

sectionLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const sectionId = link.dataset.sectionTarget;

    if (sectionId) {
      setActiveLink(sectionId);
    }
  });
});

detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openDetailModal(button.dataset.detail);
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visibleEntry) {
      setActiveLink(visibleEntry.target.id);
    }
  },
  {
    rootMargin: "-25% 0px -55% 0px",
    threshold: [0.2, 0.4, 0.6],
  }
);

sections.forEach((section) => {
  observer.observe(section);
});
