// 카피라이팅 생성 프롬프트
export function buildCopywritingPrompt(formData, contentType) {
  const isVod = contentType === 'vod';
  
  return `당신은 교육 콘텐츠 마케팅 카피라이터입니다. 아래 정보를 바탕으로 ${isVod ? '강의' : '전자책'} 랜딩페이지용 마케팅 카피를 JSON 형식으로 작성해주세요.

[입력 정보]
- 콘텐츠 유형: ${isVod ? 'VOD 강의' : '전자책'}
- 제목: ${formData.title}
- 한 줄 소개: ${formData.subtitle || '없음'}
- 대상 ${isVod ? '수강생' : '독자'}: ${formData.target}
- ${isVod ? '커리큘럼' : '목차'}: ${formData.curriculum}
- ${isVod ? '강사' : '저자'}: ${formData.instructor}
- ${isVod ? '강사' : '저자'} 소개: ${formData.instructorDesc}
- 가격: ${formData.price}원 (정가: ${formData.originalPrice}원)
- ${isVod ? '총 강의 시간' : '페이지 수'}: ${formData.duration}

[작성 가이드라인]
- 고객 관점의 질문형 헤드라인 사용 (예: "나도 ~할 수 있을까?")
- 구체적인 숫자와 결과 제시
- 공감 가는 고민 포인트 작성
- 스파르타코딩클럽 스타일의 깔끔한 카피

[출력 형식 - 반드시 유효한 JSON만 출력, 다른 텍스트 금지]
{
  "hero": {
    "badge": "${isVod ? '비전공자를 위한 입문 강의' : '입문자를 위한 필독서'} 같은 짧은 배지",
    "headline": "질문형 메인 헤드라인 (줄바꿈은 \\n 사용)",
    "subheadline": "서브 헤드라인 2줄 (줄바꿈은 \\n 사용)"
  },
  "stats": {
    "stat1": { "number": "5,000+", "label": "${isVod ? '수강생' : '독자'}" },
    "stat2": { "number": "4.9", "label": "평균 만족도" },
    "stat3": { "number": "94%", "label": "${isVod ? '완주율' : '추천율'}" }
  },
  "changes": [
    { "title": "변화1 제목", "desc": "구체적인 설명" },
    { "title": "변화2 제목", "desc": "구체적인 설명" },
    { "title": "변화3 제목", "desc": "구체적인 설명" }
  ],
  "painPoints": [
    "타겟이 공감할 고민1",
    "타겟이 공감할 고민2",
    "타겟이 공감할 고민3",
    "타겟이 공감할 고민4"
  ],
  "skills": [
    { "title": "핵심 스킬1", "desc": "간단한 설명" },
    { "title": "핵심 스킬2", "desc": "간단한 설명" },
    { "title": "핵심 스킬3", "desc": "간단한 설명" },
    { "title": "핵심 스킬4", "desc": "간단한 설명" }
  ],
  "results": [
    { "title": "결과물1 제목", "desc": "설명" },
    { "title": "결과물2 제목", "desc": "설명" }
  ],
  "instructorQuote": "${isVod ? '강사' : '저자'}의 진심 어린 한마디 (따옴표 없이)",
  "faq": [
    { "q": "예상 질문1", "a": "친절한 답변1" },
    { "q": "예상 질문2", "a": "친절한 답변2" },
    { "q": "예상 질문3", "a": "친절한 답변3" },
    { "q": "예상 질문4", "a": "친절한 답변4" }
  ],
  "finalCta": {
    "headline": "행동을 유도하는 마지막 헤드라인",
    "subheadline": "서브 텍스트"
  },
  "imagePrompts": {
    "hero": "Hero section image prompt in English, detailed, professional",
    "skill1": "Skill 1 related image prompt in English",
    "skill2": "Skill 2 related image prompt in English",
    "skill3": "Skill 3 related image prompt in English",
    "skill4": "Skill 4 related image prompt in English"
  }
}`;
}
