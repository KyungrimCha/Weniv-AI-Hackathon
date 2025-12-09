// Gemini API 서비스
const GEMINI_TEXT_MODEL = 'gemini-2.0-flash';
const GEMINI_IMAGE_MODEL = 'gemini-2.0-flash-exp-image-generation';

// 텍스트 생성 (카피라이팅)
export async function generateCopywriting(apiKey, prompt) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TEXT_MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7 }
      })
    }
  );

  if (!response.ok) {
    throw new Error('카피라이팅 생성 실패');
  }

  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  
  // JSON 파싱 (```json 마크다운 제거)
  const jsonStr = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(jsonStr);
}

// 이미지 생성 (Nano Banana)
export async function generateImage(apiKey, prompt) {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_IMAGE_MODEL}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ 
            parts: [{ 
              text: `Generate a professional, clean, modern image for an online course landing page. Style: minimal, tech-focused, no text overlay, soft lighting. ${prompt}` 
            }] 
          }],
          generationConfig: {
            responseModalities: ["TEXT", "IMAGE"]
          }
        })
      }
    );

    if (!response.ok) {
      console.error('Image generation failed:', response.status);
      return null;
    }

    const data = await response.json();
    
    // 이미지 데이터 추출
    if (data.candidates && data.candidates[0].content.parts) {
      for (const part of data.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error('Image generation error:', error);
    return null;
  }
}

// 전체 랜딩페이지 생성
export async function generateLandingPage(apiKey, formData, contentType, copyPrompt) {
  // 1. 카피라이팅 생성
  const copyContent = await generateCopywriting(apiKey, copyPrompt);
  
  // 2. 이미지 프롬프트 추출 및 병렬 생성
  const imagePrompts = copyContent.imagePrompts || {};
  const imagePromises = [
    generateImage(apiKey, imagePrompts.hero || 'Modern laptop with code on screen'),
    generateImage(apiKey, imagePrompts.skill1 || 'Programming concept illustration'),
    generateImage(apiKey, imagePrompts.skill2 || 'Code modules and functions'),
    generateImage(apiKey, imagePrompts.skill3 || 'Data files and spreadsheets'),
    generateImage(apiKey, imagePrompts.skill4 || 'Automation and workflow'),
  ];
  
  const images = await Promise.all(imagePromises);
  
  // 3. 결과 반환
  return {
    copy: copyContent,
    images: {
      hero: images[0],
      skills: [images[1], images[2], images[3], images[4]]
    },
    formData,
    contentType
  };
}
