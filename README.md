## Hi there 👋

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=180&section=header&text=Hi%2C%20I'm%20Xinyang%20Wang%20👋&fontSize=42&fontColor=fff&animation=twinkling&fontAlignY=32" width="100%"/>
</div>

<div align="center">
  <a href="mailto:xinyangsally@163.com">
    <img src="https://img.shields.io/badge/Email-xinyangsally@163.com-D14836?style=for-the-badge&logo=gmail&logoColor=white"/>
  </a>
  <a href="https://xinyangsally.github.io/XinyangSally/">
    <img src="https://img.shields.io/badge/Website-Portfolio-2f7fc1?style=for-the-badge&logo=googlechrome&logoColor=white"/>
  </a>
  <a href="https://www.linkedin.com/in/xinyangwangsally">
    <img src="https://img.shields.io/badge/LinkedIn-Xinyang%20Wang-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"/>
  </a>
  <img src="https://komarev.com/ghpvc/?username=XinyangSally&style=for-the-badge&color=blueviolet" alt="Profile Views"/>
</div>

---

## 🧠 About Me

I work on **making LLM agents decide better** — when to retrieve, when to stop, and when to hand the decision back to a person.
My work sits where **retrieval-augmented generation** meets **human–AI interaction**, validated in medical imaging, biomedical QA and controlled user studies.

- 🎓 M.S. in Computer Science @ **CUHK-Shenzhen** *(2025.08 – 2027.06)*
- 🔬 Research Assistant @ **CUHK-Shenzhen**, Prof. Manuele Reani's lab — epistemic overreliance on LLMs
- 📄 3rd author on an **AAAI**-accepted benchmark · co-first author on a **Nature Communications** submission · first author on an **IJHCS** submission
- 🧪 Currently: retrieval gating, confidence-based early exit, agent-trace compression, LLM evaluation
- 📍 Shenzhen, China

---

## 📰 News

- **[2026]** 🎉 **ASTRA-QA** accepted to **AAAI** — a benchmark for abstract question answering over documents
- **[2026]** 📤 First-author paper **transferred from CHI to IJHCS**, under review
- **[2026]** 📤 Lymphoma AI diagnosis paper under review at **Nature Communications**

---

## 🔭 Research Interests

```
Retrieval-Augmented Generation (RAG)   ·   LLM Agent Decisions   ·   Human–AI Interaction
Trust Calibration & Overreliance       ·   Medical Image Analysis  ·   LLM Evaluation
```

---

## 🚀 Selected Projects

### 🧬 Lymphoma Diagnosis with Weakly Supervised Federated Learning
> Multi-centre lymphoma diagnosis where slides never leave the hospital.

- Weak supervision on **slide-level labels only** (ViT patch features → Top-K MIL aggregation), plus **FedAvg / FedProx** across **10 hospitals**
- Model level: **91.2%** binary accuracy, **86.3%** five-class F1
- With AI assistance, 6 pathologists improved subtype accuracy **63.69% → 83.57%** and cut diagnosis time by **18.5%**
- 📤 **Nature Communications**, under review · co-first author (2nd)

---

### 📰 Prompt Coaching & Response Structure in AI-Assisted News Evaluation
> Does scaffolding belong before the prompt or after the answer?

- **2×2** between-subjects study, **N = 301**, **1,204 trials**; response-side content held word-for-word identical, only its structure changed
- Prompt-side scaffolding main effect on appropriate adoption **F(1,297) = 13.70, p = .0003**
- Structuring the response alone **lowered** appropriate adoption (.571 → .424); combined with prompt side it reached **.688**
- 📤 **IJHCS** (transferred from CHI), under review · first author

---

### 📚 ASTRA-QA: A Benchmark for Abstract Question Answering over Documents
> Two rulers instead of one score: coverage and faithfulness.

- **869** QA pairs over **2,095** documents, 5 question types × 3 retrieval scopes
- Each question carries a required-topic set (coverage, T-F1) and a relevant-but-unsupported hallucination set (response-level hallucination), scored **separately**
- Head-to-head evaluation of **5 RAG methods** — higher coverage consistently came with more hallucination
- ✅ **AAAI** accepted · 3rd author · [repo](https://github.com/XinyangSally/astra-benchmark)

---

### 🏥 BioMed-RAG: Lower Latency Without Losing Accuracy
> Compress GraphRAG's multi-round reasoning into fewer model calls.

- Three modules: merge Plan / Thought / Act into **a single forward pass**; **confidence-based early exit**; Top-3 semantic-neighbour dynamic few-shot
- Fixed Qwen2.5-7B-Instruct backbone served by **vLLM** — only the inference orchestration changes
- **27% lower inference latency** on average, accuracy **40.94% vs 40.74%** (essentially unchanged)
- Co-first author / proposer

---

### 🦷 DentalGPT: Retrieve Only When the Model Is Unsure
> Training-free gating for dental QA — despite the name, no model was trained.

- ETL: scanned exam material → **15,000+ pages → 3,700+** validated QA pairs via MinerU + JSON Schema normalisation
- Gate: generate 20 tokens bare, compute the **top-1 / top-2 logit margin**, retrieve only above a threshold
- Retrieval rate **100% → 26.8%**; end-to-end **3,280 → 1,520 ms**; incremental retrieval overhead **+2,130 → +370 ms**; F1 **72.5** vs 73.2 for always-RAG

---

### 🏢 Enterprise Policy RAG with a Reproducible Evaluation
> Show where it fails before claiming it works.

- Clause-level chunking with **citation anchors**; four-stage pipeline from test-set generation to RAGAS scoring
- **118** stratified questions (single-section / cross-section / numeric)
- Faithfulness **0.864** vs answer correctness **0.652** — the gap located the bottleneck in **retrieval recall**, not generation
- Internship project, shown fully de-identified

---

<details>
<summary><b>Also built</b></summary>

- 💬 **Mimi Chat** — a multi-model workbench: 20+ providers behind a declarative `model_card`, cancellable SSE streaming, document RAG with citations, PDF highlight write-back. No effect numbers reported; 20+ is a feature count.
- ⚖️ **WRAP** — legal-document analysis (University of Utah capstone, 4-person team): Chrome extension detects documents on the web → Flask NLP backend classifies and summarises → **MongoDB** stores and React web app archives them. MIT License. No benchmark in the project, so no accuracy or latency is claimed.

</details>

---

## 📝 Publications

| Status | Title | Venue | Role |
|:---:|:---|:---:|:---:|
| ✅ Accepted | ASTRA-QA: A Benchmark for Abstract Question Answering over Documents | **AAAI** | 3rd author |
| 📤 Under review | Artificial intelligence-assisted lymphoma diagnosis in routine digital pathology: a multicentre federated learning study | **Nature Communications** | Co-first (2nd) |
| 📤 Under review | Prompt Coaching and Response Structure in AI-Assisted News Evaluation: Inquiry, Reliance, and Criterion Validity | **IJHCS** *(from CHI)* | 1st author |

---

## 💼 Experience

| Period | Role | Where |
|:---|:---|:---|
| 2026.06 – present | LLM Algorithm Intern | China Electric Power Research Institute |
| 2026.01 – 2026.07 | Research Assistant *(part-time)* | CUHK-Shenzhen · Reani Lab |
| 2025.01 – 2025.08 | Algorithm Intern | Touchefuture |
| 2024.05 – 2024.08 | Algorithm Intern | China Transport Information Technology Group |

---

## 🛠️ Tech Stack

### AI / ML
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white)
![HuggingFace](https://img.shields.io/badge/HuggingFace-FFD21E?style=flat-square&logo=huggingface&logoColor=black)
![vLLM](https://img.shields.io/badge/vLLM-6C3483?style=flat-square&logo=python&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=flat-square&logo=scikit-learn&logoColor=white)

### LLM & Retrieval
![RAG](https://img.shields.io/badge/RAG%20%2F%20GraphRAG-2f7fc1?style=flat-square)
![RAGAS](https://img.shields.io/badge/RAGAS%20Eval-4f8a80?style=flat-square)
![Agent](https://img.shields.io/badge/Agent%20Workflow-8a5206?style=flat-square)

### Languages & Tools
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![C++](https://img.shields.io/badge/C++-00599C?style=flat-square&logo=c%2B%2B&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black)
![CUDA](https://img.shields.io/badge/CUDA-76B900?style=flat-square&logo=nvidia&logoColor=white)

---

## 📊 GitHub Stats

<div align="center">
  <img height="165" alt="XinyangSally's GitHub stats" src="https://github-readme-stats.vercel.app/api?username=XinyangSally&show_icons=true&theme=tokyonight&hide_border=true"/>
  <img height="165" alt="Top languages by repository" src="https://github-readme-stats.vercel.app/api/top-langs/?username=XinyangSally&layout=compact&theme=tokyonight&hide_border=true"/>
</div>

---

## 🎓 Education

| Degree | Major | Institution | GPA | Period |
|:---:|:---:|:---:|:---:|:---:|
| M.S. | Computer Science | The Chinese University of Hong Kong, Shenzhen | — | 2025.08 – 2027.06 |
| B.S. | Computer Science | University of Utah · Kahlert School of Computing | 3.876 / 4.00 | 2021.05 – 2024.12 |

> 🏅 Dean's List · Utah Global Scholarship · Eccles Undergraduate Merit Scholarship

---

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=100&section=footer" width="100%"/>
</div>
