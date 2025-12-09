// HTML 코드 생성기
import { colors, typography } from '../config/designSystem.js';

export function generateHTML(data) {
  const { copy, images, formData } = data;
  
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${formData.title}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Pretendard', -apple-system, sans-serif; 
      color: ${colors.textPrimary}; 
      line-height: 1.6;
      background: ${colors.background};
    }
    .section { 
      padding: 120px 24px; 
      max-width: 900px; 
      margin: 0 auto; 
    }
    .section-narrow { max-width: 700px; }
    .section-border { border-top: 1px solid ${colors.border}; }
    .badge { 
      font-size: 15px; 
      color: ${colors.primary}; 
      font-weight: 600; 
      margin-bottom: 12px; 
    }
    .headline { 
      font-size: 28px; 
      font-weight: bold; 
      margin-bottom: 16px; 
      line-height: 1.4; 
    }
    .headline-hero { font-size: 36px; }
    .text-secondary { color: ${colors.textSecondary}; }
    .text-tertiary { color: ${colors.textTertiary}; }
    .btn-primary { 
      background: ${colors.primary}; 
      color: #fff; 
      border: none; 
      padding: 20px 56px; 
      border-radius: 12px; 
      font-size: 18px; 
      font-weight: 600; 
      cursor: pointer; 
    }
    .grid-2 { 
      display: grid; 
      grid-template-columns: repeat(2, 1fr); 
      gap: 24px; 
    }
    .card { 
      border: 1px solid ${colors.border}; 
      border-radius: 16px; 
      overflow: hidden; 
    }
    .card img { width: 100%; height: 140px; object-fit: cover; }
    .card-body { padding: 24px; }
    .stats { 
      display: flex; 
      justify-content: center; 
      gap: 64px; 
      padding: 48px 24px;
      border-top: 1px solid ${colors.border};
      border-bottom: 1px solid ${colors.border};
    }
    .stat { text-align: center; }
    .stat-number { font-size: 36px; font-weight: bold; color: ${colors.primary}; }
    .stat-label { font-size: 14px; color: ${colors.textTertiary}; margin-top: 4px; }
    .list-item {
      padding: 20px 0;
      font-size: 17px;
      display: flex;
      align-items: center;
      gap: 16px;
      border-bottom: 1px solid ${colors.border};
    }
    .list-item:last-child { border-bottom: none; }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: ${colors.primary};
      flex-shrink: 0;
    }
    .tag {
      background: ${colors.surface};
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 14px;
      color: ${colors.textSecondary};
    }
    .quote {
      border-left: 3px solid ${colors.primary};
      padding-left: 20px;
      font-size: 16px;
      color: ${colors.textSecondary};
      line-height: 1.8;
    }
  </style>
</head>
<body>

  <!-- Hero Section -->
  <section class="section" style="padding-top: 100px; padding-bottom: 80px;">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;">
      <div>
        <p class="badge">${copy.hero.badge}</p>
        <h1 class="headline headline-hero">${copy.hero.headline.replace(/\\n/g, '<br>')}</h1>
        <p class="text-secondary" style="font-size: 17px; margin-bottom: 32px; line-height: 1.7;">
          ${copy.hero.subheadline.replace(/\\n/g, '<br>')}
        </p>
        <div style="display: flex; gap: 16px; align-items: center;">
          <span style="font-size: 32px; font-weight: bold;">${formData.price}원</span>
          <span class="text-tertiary" style="text-decoration: line-through;">${formData.originalPrice}원</span>
        </div>
      </div>
      <div>
        ${images.hero 
          ? `<img src="${images.hero}" alt="Hero" style="width: 100%; height: 320px; object-fit: cover; border-radius: 12px;">` 
          : `<div style="width: 100%; height: 320px; background: ${colors.surface}; border-radius: 12px;"></div>`
        }
      </div>
    </div>
  </section>

  <!-- Stats Section -->
  <div class="stats">
    ${Object.values(copy.stats).map(stat => `
      <div class="stat">
        <div class="stat-number">${stat.number}</div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `).join('')}
  </div>

  <!-- 3가지 변화 Section -->
  <section class="section">
    <p class="badge">수강 후 달라지는</p>
    <h2 class="headline" style="margin-bottom: 60px;">3가지 변화</h2>
    ${copy.changes.map((item, i) => `
      <div style="display: grid; grid-template-columns: 60px 1fr; gap: 24px; margin-bottom: 48px;">
        <div style="font-size: 14px; font-weight: 600; color: ${colors.primary};">0${i + 1}</div>
        <div>
          <div style="font-size: 20px; font-weight: 600; margin-bottom: 8px;">${item.title}</div>
          <div class="text-secondary" style="line-height: 1.7;">${item.desc}</div>
        </div>
      </div>
    `).join('')}
  </section>

  <!-- Target Section -->
  <section class="section section-narrow section-border">
    <h2 class="headline" style="margin-bottom: 48px;">이런 분께 추천합니다</h2>
    ${copy.painPoints.map((text, i) => `
      <div class="list-item" ${i === copy.painPoints.length - 1 ? 'style="border-bottom: none;"' : ''}>
        <div class="dot"></div>
        ${text}
      </div>
    `).join('')}
  </section>

  <!-- Skills Section -->
  <section class="section section-border">
    <p class="badge">이 강의에서 배우는</p>
    <h2 class="headline" style="margin-bottom: 48px;">핵심 스킬 4가지</h2>
    <div class="grid-2">
      ${copy.skills.map((skill, i) => `
        <div class="card">
          ${images.skills && images.skills[i] 
            ? `<img src="${images.skills[i]}" alt="${skill.title}">` 
            : `<div style="width: 100%; height: 140px; background: ${colors.surface};"></div>`
          }
          <div class="card-body">
            <div style="font-size: 13px; color: ${colors.primary}; font-weight: 600; margin-bottom: 8px;">0${i + 1}</div>
            <div style="font-size: 18px; font-weight: 600; margin-bottom: 6px;">${skill.title}</div>
            <div class="text-tertiary" style="font-size: 14px;">${skill.desc}</div>
          </div>
        </div>
      `).join('')}
    </div>
  </section>

  <!-- Instructor Section -->
  <section class="section section-border">
    <div style="display: grid; grid-template-columns: 240px 1fr; gap: 48px; align-items: start;">
      <div style="width: 240px; height: 300px; background: ${colors.surface}; border-radius: 16px;"></div>
      <div>
        <p class="badge">강사 소개</p>
        <h3 style="font-size: 28px; font-weight: bold; margin-bottom: 8px;">${formData.instructor}</h3>
        <p class="text-tertiary" style="margin-bottom: 24px;">${formData.instructorDesc}</p>
        <p class="quote">"${copy.instructorQuote}"</p>
      </div>
    </div>
  </section>

  <!-- Price Section -->
  <section class="section section-narrow section-border" style="text-align: center;">
    <h2 class="headline" style="margin-bottom: 48px;">수강료 안내</h2>
    <div style="border: 1px solid ${colors.border}; border-radius: 24px; padding: 48px 40px;">
      <div class="text-tertiary" style="text-decoration: line-through; margin-bottom: 8px;">정가 ${formData.originalPrice}원</div>
      <div style="font-size: 44px; font-weight: bold; color: ${colors.primary}; margin-bottom: 32px;">${formData.price}원</div>
      <button class="btn-primary" style="width: 100%;">지금 수강 신청하기</button>
    </div>
  </section>

  <!-- FAQ Section -->
  <section class="section section-narrow section-border">
    <h2 class="headline" style="margin-bottom: 48px;">자주 묻는 질문</h2>
    ${copy.faq.map((item, i) => `
      <div style="padding: 24px 0; ${i < copy.faq.length - 1 ? `border-bottom: 1px solid ${colors.border};` : ''}">
        <div style="font-size: 17px; font-weight: 600; margin-bottom: 12px;">Q. ${item.q}</div>
        <div class="text-secondary" style="line-height: 1.7;">${item.a}</div>
      </div>
    `).join('')}
  </section>

  <!-- Final CTA Section -->
  <section class="section section-border" style="text-align: center;">
    <h2 class="headline">${copy.finalCta.headline}</h2>
    <p class="text-secondary" style="margin-bottom: 40px;">${copy.finalCta.subheadline}</p>
    <button class="btn-primary">수강 신청하기</button>
  </section>

</body>
</html>`;
}
