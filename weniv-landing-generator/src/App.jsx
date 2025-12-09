import React, { useState } from 'react';
import { colors } from './config/designSystem.js';
import { generateLandingPage } from './services/geminiApi.js';
import { buildCopywritingPrompt } from './prompts/copywritingPrompt.js';
import { generateHTML } from './utils/htmlGenerator.js';

export default function App() {
  const [step, setStep] = useState(1);
  const [apiKey, setApiKey] = useState('');
  const [contentType, setContentType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedData, setGeneratedData] = useState(null);
  const [activeTab, setActiveTab] = useState('preview');
  
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    target: '',
    curriculum: '',
    instructor: '',
    instructorDesc: '',
    price: '',
    originalPrice: '',
    duration: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    
    try {
      const prompt = buildCopywritingPrompt(formData, contentType);
      const result = await generateLandingPage(apiKey, formData, contentType, prompt);
      setGeneratedData(result);
      setStep(3);
    } catch (error) {
      alert('생성 중 오류가 발생했습니다: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = () => {
    const html = generateHTML(generatedData);
    navigator.clipboard.writeText(html);
    alert('HTML 코드가 복사되었습니다!');
  };

  const handleDownload = () => {
    const html = generateHTML(generatedData);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.title || 'landing-page'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // 공통 스타일
  const styles = {
    container: {
      fontFamily: "'Pretendard', -apple-system, sans-serif",
      backgroundColor: colors.surface,
      minHeight: '100vh',
      padding: '40px 20px'
    },
    wrapper: {
      maxWidth: '900px',
      margin: '0 auto'
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: '16px',
      padding: '40px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: `1px solid ${colors.borderLight}`,
      borderRadius: '8px',
      fontSize: '15px',
      boxSizing: 'border-box'
    },
    label: {
      fontSize: '14px',
      fontWeight: '600',
      color: colors.textSecondary,
      display: 'block',
      marginBottom: '8px'
    },
    button: {
      width: '100%',
      padding: '16px',
      backgroundColor: colors.primary,
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        
        {/* 헤더 */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: colors.textPrimary, marginBottom: '8px' }}>
            위니브 랜딩페이지 생성기
          </h1>
          <p style={{ fontSize: '16px', color: colors.textSecondary }}>
            AI가 마케팅 카피와 이미지를 자동으로 생성합니다
          </p>
        </div>

        {/* 스텝 인디케이터 */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: step >= s ? colors.primary : colors.borderLight,
              color: step >= s ? '#fff' : colors.textTertiary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              {s}
            </div>
          ))}
        </div>

        {/* Step 1: API 키 + 타입 선택 */}
        {step === 1 && (
          <div style={styles.card}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '32px' }}>시작하기</h2>
            
            <div style={{ marginBottom: '32px' }}>
              <label style={styles.label}>Gemini API Key</label>
              <input 
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIza..."
                style={styles.input}
              />
              <p style={{ fontSize: '13px', color: colors.textTertiary, marginTop: '8px' }}>
                <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" style={{ color: colors.primary }}>
                  Google AI Studio
                </a>에서 무료로 발급받을 수 있습니다
              </p>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <label style={styles.label}>콘텐츠 유형</label>
              <div style={{ display: 'flex', gap: '16px' }}>
                {[
                  { id: 'vod', icon: '🎬', title: 'VOD 강의', desc: '위니버시티' },
                  { id: 'ebook', icon: '📚', title: '전자책', desc: '위니북스' }
                ].map(type => (
                  <button
                    key={type.id}
                    onClick={() => setContentType(type.id)}
                    style={{
                      flex: 1,
                      padding: '24px',
                      border: `2px solid ${contentType === type.id ? colors.primary : colors.borderLight}`,
                      borderRadius: '12px',
                      backgroundColor: contentType === type.id ? '#F0F5FF' : '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontSize: '32px', marginBottom: '12px' }}>{type.icon}</div>
                    <div style={{ fontSize: '16px', fontWeight: '600', color: colors.textPrimary }}>{type.title}</div>
                    <div style={{ fontSize: '14px', color: colors.textTertiary, marginTop: '4px' }}>{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => apiKey && contentType && setStep(2)}
              disabled={!apiKey || !contentType}
              style={{
                ...styles.button,
                backgroundColor: apiKey && contentType ? colors.primary : colors.borderLight,
                cursor: apiKey && contentType ? 'pointer' : 'not-allowed'
              }}
            >
              다음
            </button>
          </div>
        )}

        {/* Step 2: 정보 입력 */}
        {step === 2 && (
          <div style={styles.card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}>←</button>
              <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>
                {contentType === 'vod' ? 'VOD 강의' : '전자책'} 정보 입력
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={styles.label}>{contentType === 'vod' ? '강의명' : '책 제목'} *</label>
                  <input name="title" value={formData.title} onChange={handleInputChange} placeholder="예: 비전공자를 위한 Python 입문" style={styles.input} />
                </div>
                <div>
                  <label style={styles.label}>한 줄 소개</label>
                  <input name="subtitle" value={formData.subtitle} onChange={handleInputChange} placeholder="예: 코딩 경험 없어도 5주면 충분합니다" style={styles.input} />
                </div>
              </div>

              <div>
                <label style={styles.label}>대상 {contentType === 'vod' ? '수강생' : '독자'} *</label>
                <textarea name="target" value={formData.target} onChange={handleInputChange} placeholder="예: 코딩을 처음 시작하는 비전공자, 업무 자동화를 원하는 직장인" rows={2} style={{ ...styles.input, resize: 'vertical' }} />
              </div>

              <div>
                <label style={styles.label}>{contentType === 'vod' ? '커리큘럼' : '목차'} *</label>
                <textarea name="curriculum" value={formData.curriculum} onChange={handleInputChange} placeholder="섹션별로 줄바꿈해서 입력해주세요" rows={5} style={{ ...styles.input, resize: 'vertical' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px' }}>
                <div>
                  <label style={styles.label}>{contentType === 'vod' ? '강사명' : '저자명'} *</label>
                  <input name="instructor" value={formData.instructor} onChange={handleInputChange} placeholder="예: 이호준" style={styles.input} />
                </div>
                <div>
                  <label style={styles.label}>{contentType === 'vod' ? '강사' : '저자'} 소개</label>
                  <input name="instructorDesc" value={formData.instructorDesc} onChange={handleInputChange} placeholder="예: 위니브 대표, Python 강의 10년" style={styles.input} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={styles.label}>판매가 *</label>
                  <input name="price" value={formData.price} onChange={handleInputChange} placeholder="49000" style={styles.input} />
                </div>
                <div>
                  <label style={styles.label}>정가</label>
                  <input name="originalPrice" value={formData.originalPrice} onChange={handleInputChange} placeholder="99000" style={styles.input} />
                </div>
                <div>
                  <label style={styles.label}>{contentType === 'vod' ? '총 강의 시간' : '페이지 수'}</label>
                  <input name="duration" value={formData.duration} onChange={handleInputChange} placeholder={contentType === 'vod' ? '약 8시간' : '320페이지'} style={styles.input} />
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isLoading || !formData.title || !formData.target || !formData.curriculum}
                style={{
                  ...styles.button,
                  backgroundColor: isLoading ? colors.textTertiary : colors.primary,
                  cursor: isLoading ? 'wait' : 'pointer',
                  marginTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isLoading ? '🔄 AI가 생성 중... (약 30초 소요)' : '랜딩페이지 생성하기'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: 결과 */}
        {step === 3 && generatedData && (
          <div style={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setActiveTab('preview')}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: activeTab === 'preview' ? colors.primary : '#fff',
                    color: activeTab === 'preview' ? '#fff' : colors.textSecondary,
                    border: activeTab === 'preview' ? 'none' : `1px solid ${colors.borderLight}`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  프리뷰
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: activeTab === 'code' ? colors.primary : '#fff',
                    color: activeTab === 'code' ? '#fff' : colors.textSecondary,
                    border: activeTab === 'code' ? 'none' : `1px solid ${colors.borderLight}`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  HTML 코드
                </button>
              </div>
              <button
                onClick={() => { setStep(2); setGeneratedData(null); }}
                style={{
                  padding: '10px 16px',
                  backgroundColor: '#fff',
                  color: colors.textSecondary,
                  border: `1px solid ${colors.borderLight}`,
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                다시 생성
              </button>
            </div>

            {activeTab === 'preview' && (
              <div style={{ border: `1px solid ${colors.border}`, borderRadius: '12px', overflow: 'hidden' }}>
                <iframe
                  srcDoc={generateHTML(generatedData)}
                  style={{ width: '100%', height: '600px', border: 'none' }}
                  title="Preview"
                />
              </div>
            )}

            {activeTab === 'code' && (
              <div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginBottom: '8px' }}>
                  <button onClick={handleCopyCode} style={{ padding: '8px 16px', backgroundColor: colors.primary, color: '#fff', border: 'none', borderRadius: '6px', fontSize: '14px', cursor: 'pointer' }}>
                    코드 복사
                  </button>
                  <button onClick={handleDownload} style={{ padding: '8px 16px', backgroundColor: '#fff', color: colors.primary, border: `1px solid ${colors.primary}`, borderRadius: '6px', fontSize: '14px', cursor: 'pointer' }}>
                    HTML 다운로드
                  </button>
                </div>
                <pre style={{
                  backgroundColor: colors.textPrimary,
                  color: colors.borderLight,
                  padding: '24px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  overflow: 'auto',
                  maxHeight: '500px'
                }}>
                  {generateHTML(generatedData)}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
