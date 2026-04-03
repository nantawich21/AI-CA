import React, { useState } from 'react';
import { Home, List, MessageSquare, Image as ImageIcon, LayoutTemplate, User, ArrowRight, Zap, Video, Play, Clapperboard, Sparkles, ChevronRight } from 'lucide-react';

// --- UI Components ---
const AppleCard = ({ children, className = "", onClick }: any) => (
  <div 
    onClick={onClick}
    className={`bg-[#F5F5F7] rounded-[22px] p-8 transition-all duration-300 ${onClick ? 'cursor-pointer hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1' : ''} ${className}`}
  >
    {children}
  </div>
);

const AppleButton = ({ children, onClick, variant = 'primary', className = "" }: any) => {
  const baseStyle = "rounded-full px-6 py-3 font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm";
  const variants = {
    primary: "bg-[#0066CC] text-white hover:bg-[#0055B3]",
    secondary: "bg-[#E8E8ED] text-[#1D1D1F] hover:bg-[#D2D2D7]",
    nav: "bg-transparent text-[#1D1D1F] hover:text-[#0066CC]"
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`}>
      {children}
    </button>
  );
};

const AppleBadge = ({ children, gradient = "from-pink-400 to-orange-400", className="" }: any) => (
  <span className={`inline-block bg-gradient-to-r ${gradient} text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${className}`}>
    {children}
  </span>
);

const SectionHeader = ({ title, subtitle, centered = false }: any) => (
  <div className={`mb-10 ${centered ? 'text-center' : 'text-left'}`}>
    <h2 className="text-3xl md:text-5xl font-semibold text-[#1D1D1F] tracking-tight mb-4">{title}</h2>
    {subtitle && <p className="text-lg md:text-xl text-[#86868B] max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

// --- Pages ---

const HomePage = ({ navigate }: { navigate: (page: string) => void }) => (
  <div className="space-y-20 animate-in fade-in duration-700 pt-10 pb-20">
    {/* Hero */}
    <div className="text-center max-w-4xl mx-auto px-4">
      <AppleBadge gradient="from-[#FF9A9E] to-[#FECFEF]" className="mb-6 text-[#1D1D1F]">New Course</AppleBadge>
      <h1 className="text-5xl md:text-7xl font-semibold text-[#1D1D1F] tracking-tight mb-6 leading-tight">
        AI สำหรับงานนิเทศศาสตร์
      </h1>
      <p className="text-xl md:text-2xl text-[#86868B] mb-10 font-light leading-relaxed">
        ก้าวข้ามขีดจำกัดของการทำวิดีโอแบบเดิมๆ ด้วยผู้ช่วยสุดล้ำ 
        ปลดล็อกพลังความคิดสร้างสรรค์ของคุณให้สุดปัง
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <AppleButton onClick={() => navigate('outline')}>
          เริ่มต้นเรียนรู้ <ChevronRight size={18} />
        </AppleButton>
        <AppleButton variant="secondary" onClick={() => navigate('instructor')}>
          ทำความรู้จักผู้สอน
        </AppleButton>
      </div>
    </div>

    {/* Shelf System */}
    <div className="px-4">
      <h3 className="text-2xl font-semibold text-[#1D1D1F] mb-6 pl-2 md:pl-0 max-w-7xl mx-auto">เนื้อหาที่น่าสนใจ</h3>
      <div className="flex overflow-x-auto hide-scrollbar gap-6 pb-8 snap-x max-w-7xl mx-auto">
        <AppleCard className="min-w-[300px] md:min-w-[400px] snap-center" onClick={() => navigate('outline')}>
          <List size={32} className="text-[#0066CC] mb-6" strokeWidth={1.5} />
          <h4 className="text-2xl font-semibold text-[#1D1D1F] mb-2">โครงร่างเนื้อหา</h4>
          <p className="text-[#86868B]">Roadmap 7 สเต็ปเทพ ปั้นงานวิดีโอด้วย AI</p>
        </AppleCard>
        <AppleCard className="min-w-[300px] md:min-w-[400px] snap-center" onClick={() => navigate('ai-prompt')}>
          <MessageSquare size={32} className="text-[#0066CC] mb-6" strokeWidth={1.5} />
          <h4 className="text-2xl font-semibold text-[#1D1D1F] mb-2">Prompt ในงาน AI</h4>
          <p className="text-[#86868B]">เคล็ดลับการสั่ง AI ให้ได้ดั่งใจ โครงสร้างที่ต้องรู้</p>
        </AppleCard>
        <AppleCard className="min-w-[300px] md:min-w-[400px] snap-center" onClick={() => navigate('storyboard')}>
          <LayoutTemplate size={32} className="text-[#0066CC] mb-6" strokeWidth={1.5} />
          <h4 className="text-2xl font-semibold text-[#1D1D1F] mb-2">สร้างสตอรี่บอร์ด</h4>
          <p className="text-[#86868B]">เสกไอเดียเป็นภาพ ร่างสตอรี่บอร์ดแบบมือโปร</p>
        </AppleCard>
        <AppleCard className="min-w-[300px] md:min-w-[400px] snap-center" onClick={() => navigate('media')}>
          <Video size={32} className="text-[#0066CC] mb-6" strokeWidth={1.5} />
          <h4 className="text-2xl font-semibold text-[#1D1D1F] mb-2">สร้างภาพและวิดีโอ</h4>
          <p className="text-[#86868B]">กำกับ AI ให้สร้าง Visual สุดอลังการ</p>
        </AppleCard>
      </div>
    </div>
  </div>
);

const OutlinePage = () => (
  <div className="space-y-12 animate-in fade-in duration-700 py-12 px-4 max-w-7xl mx-auto">
    <SectionHeader title="โครงร่างเนื้อหา" subtitle="Roadmap 7 สเต็ปเทพ ปั้นงานวิดีโอด้วย AI" />
    
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <AppleCard className="md:col-span-2 md:row-span-2 flex flex-col justify-between bg-gradient-to-br from-[#F5F5F7] to-[#E8E8ED]">
        <div>
          <Zap size={40} className="text-[#0066CC] mb-6" strokeWidth={1.5} />
          <h3 className="text-3xl font-semibold text-[#1D1D1F] mb-4">1. สร้างจุดเริ่มต้นของเนื้อหาด้วย AI</h3>
          <p className="text-[#86868B] text-lg">เริ่มต้นไอเดียที่ใช่ ด้วยการใช้ AI เป็นคู่คิดในการระดมสมองและวางโครงเรื่อง</p>
        </div>
      </AppleCard>
      
      <AppleCard>
        <LayoutTemplate size={28} className="text-[#1D1D1F] mb-4" strokeWidth={1.5} />
        <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">2. สร้างสตอรี่บอร์ด</h3>
        <p className="text-[#86868B] text-sm">จัดลำดับภาพและมุมกล้อง</p>
      </AppleCard>

      <AppleCard>
        <ImageIcon size={28} className="text-[#1D1D1F] mb-4" strokeWidth={1.5} />
        <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">3. สร้างภาพประกอบ</h3>
        <p className="text-[#86868B] text-sm">เจนภาพสวยๆ สำหรับสตอรี่บอร์ด</p>
      </AppleCard>

      <AppleCard className="md:col-span-2 bg-[#1D1D1F] text-white">
        <Video size={32} className="text-[#A1C4FD] mb-4" strokeWidth={1.5} />
        <h3 className="text-2xl font-semibold mb-2 text-white">4. สร้างวิดีโอด้วย AI</h3>
        <p className="text-gray-400">เปลี่ยนข้อความหรือภาพนิ่งให้กลายเป็นวิดีโอเคลื่อนไหวสุดอลังการ</p>
      </AppleCard>

      <AppleCard>
        <Play size={28} className="text-[#1D1D1F] mb-4" strokeWidth={1.5} />
        <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">5. สร้างเสียงประกอบ</h3>
        <p className="text-[#86868B] text-sm">AI Voiceover และ Sound Effects</p>
      </AppleCard>

      <AppleCard>
        <Clapperboard size={28} className="text-[#1D1D1F] mb-4" strokeWidth={1.5} />
        <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">6. Post Production</h3>
        <p className="text-[#86868B] text-sm">ตัดต่อและปรับแต่งด้วย AI</p>
      </AppleCard>

      <AppleCard className="md:col-span-2 flex items-center gap-6">
        <Sparkles size={40} className="text-[#0066CC] shrink-0" strokeWidth={1.5} />
        <div>
          <h3 className="text-2xl font-semibold text-[#1D1D1F] mb-2">7. Vibe Coding</h3>
          <p className="text-[#86868B]">สร้างเว็บแอปด้วย AI เพื่อนำเสนอผลงาน</p>
        </div>
      </AppleCard>
    </div>
  </div>
);

const AiPromptPage = () => (
  <div className="space-y-12 animate-in fade-in duration-700 py-12 px-4 max-w-4xl mx-auto">
    <SectionHeader title="Prompt ในงาน AI" subtitle="ศิลปะแห่งการสั่งการ AI ให้ได้ผลลัพธ์สุดปัง!" />
    
    <AppleCard>
      <h2 className="text-2xl font-semibold text-[#1D1D1F] mb-4">Prompt คืออะไร?</h2>
      <p className="text-[#86868B] text-lg leading-relaxed">
        ชุดคำสั่ง คำถาม หรือข้อมูลที่เราป้อนให้ AI เพื่อสื่อสารและให้ AI สร้างผลลัพธ์ที่เราต้องการออกมา ยิ่งสั่งเก่ง งานยิ่งเป๊ะ!
      </p>
    </AppleCard>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <AppleCard>
        <h2 className="text-xl font-semibold text-[#1D1D1F] mb-6">โครงสร้างของ Prompt ที่ดี</h2>
        <ul className="space-y-4 text-[#86868B]">
          <li className="flex flex-col"><span className="font-semibold text-[#1D1D1F]">Role</span> กำหนดบทบาทให้ AI</li>
          <li className="flex flex-col"><span className="font-semibold text-[#1D1D1F]">Task</span> งานที่ต้องการให้ทำ</li>
          <li className="flex flex-col"><span className="font-semibold text-[#1D1D1F]">Context</span> ข้อมูลพื้นฐาน/บริบท</li>
          <li className="flex flex-col"><span className="font-semibold text-[#1D1D1F]">Format</span> รูปแบบผลลัพธ์ที่อยากได้</li>
          <li className="flex flex-col"><span className="font-semibold text-[#1D1D1F]">Constraints</span> ข้อจำกัด โทนภาษา ความยาว</li>
          <li className="flex flex-col"><span className="font-semibold text-[#1D1D1F]">Examples</span> ตัวอย่างอ้างอิง (ถ้ามี)</li>
        </ul>
      </AppleCard>

      <AppleCard>
        <h2 className="text-xl font-semibold text-[#1D1D1F] mb-6">ทำไม PROMPT ที่ดีจึงสำคัญ?</h2>
        <ul className="list-disc list-inside space-y-3 text-[#86868B]">
          <li>ได้ข้อมูลที่ถูกต้องและตรงจุด</li>
          <li>ประหยัดเวลาและค่าใช้จ่ายในการใช้งาน</li>
          <li>ยกระดับ Digital Literacy ของตัวเราเอง</li>
          <li>ประยุกต์ใช้งานได้หลากหลายช่องทาง</li>
          <li>ดึงศักยภาพสูงสุดของ AI ออกมาใช้ได้จริง</li>
        </ul>
      </AppleCard>
    </div>

    <div>
      <h2 className="text-3xl font-semibold text-[#1D1D1F] mb-8 mt-16">รูปแบบการเขียน Prompt</h2>
      <div className="space-y-6">
        <AppleCard>
          <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">1. Prompt พื้นฐาน</h3>
          <p className="text-[#86868B] mb-4">เขียนเป็นข้อความเชิงบรรยาย เรียบเรียงเป็นประโยค สื่อสารชัดเจน เอาใจความสำคัญไว้ต้นประโยค</p>
          <div className="bg-white p-4 rounded-xl text-sm text-[#86868B] border border-gray-100">
            <strong>ตัวอย่าง:</strong> สร้างภาพแมวพันธุ์อเมริกันชอร์ตแฮร์ ขนลายสีเทาดำ กำลังนอนขดตัวอยู่บนผ้าห่มขนนุ่มสีครีม ในห้องนั่งเล่นบรรยากาศอบอุ่น แสงแดดส่องผ่านหน้าต่างตกกระทบตัวแมวอย่างนุ่มนวล ฉากหลังเบลอเล็กน้อย
          </div>
        </AppleCard>
        
        <AppleCard>
          <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">2. Prompt แบบ Markdown</h3>
          <p className="text-[#86868B] mb-4">แยกหัวข้อเป็น Bullet หรือลำดับตัวเลข เพื่อให้ AI เห็นโครงสร้างความชัดเจนของเนื้อหา</p>
          <div className="bg-white p-4 rounded-xl text-sm text-[#86868B] border border-gray-100">
            <strong>ตัวอย่าง:</strong> ในฐานะ Creative โฆษณา ขอให้คิดวิดีโอโฆษณารถ F1 ทางโทรทัศน์ความยาว 30 วินาที โดยมีรายละเอียดดังนี้<br/><br/>
            1. เป็นโฆษณาแข่งรถที่ไทย<br/>
            2. รูปแบบเป็น City Race แข่งขันในเวลากลางคืน<br/>
            3. Mood & Tone: สนุก ตื่นเต้น เร้าใจ
          </div>
        </AppleCard>

        <AppleCard>
          <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">3. Prompt แบบ JSON</h3>
          <p className="text-[#86868B] mb-4">เขียนคล้ายโค้ดดิ้ง วางโครงสร้างไว้แล้วค่อยปรับแก้ข้อความด้านใน เหมาะกับงานที่ต้องการความเป๊ะและเป็นระบบ</p>
          <div className="bg-white p-4 rounded-xl text-sm text-[#86868B] border border-gray-100 whitespace-pre-wrap font-mono">
{`{  
  "visual_prompt": "อธิบายภาพที่อยากให้สร้างอย่างละเอียด...",
  "composition": "กำหนดมุมกล้อง เช่น close-up...",
  "mood_and_tone": "อธิบายอารมณ์ของภาพ...",
  "style": "ระบุแนวทางศิลปะ...",
  "lighting": "กำหนดลักษณะแสง..."
}`}
          </div>
        </AppleCard>
      </div>
    </div>
  </div>
);

const StoryboardPromptPage = () => (
  <div className="space-y-12 animate-in fade-in duration-700 py-12 px-4 max-w-5xl mx-auto">
    <SectionHeader title="Prompt สำหรับสร้างสตอรี่บอร์ด" subtitle="เสกไอเดียในหัว ให้กลายเป็นภาพบนกระดาน" />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <AppleCard>
        <h2 className="text-2xl font-semibold text-[#1D1D1F] mb-4">1. การขอไอเดียเล่าเรื่อง</h2>
        <p className="text-[#86868B] mb-4">ให้ AI ช่วยคิดพล็อตหรือโครงเรื่องรายการ โดยระบุข้อมูลให้ครบถ้วน:</p>
        <ul className="list-disc list-inside text-[#86868B] space-y-2 mb-6">
          <li>ประเภทรายการ</li>
          <li>Mood and tone</li>
          <li>ความยาวเนื้อหา</li>
          <li>กลุ่มเป้าหมาย</li>
          <li>วัตถุประสงค์</li>
        </ul>
        <div className="bg-white p-4 rounded-xl text-sm text-[#86868B] border border-gray-100">
          <strong>ตัวอย่าง:</strong> คุณคือผู้เชี่ยวชาญด้านการผลิตงานวิดีโอ... ผมอยากได้ไอเดียรายการท่องเที่ยวไทย Mood สนุกสนาน ความยาว 180 วินาที กลุ่มเป้าหมายวัยรุ่น...
        </div>
      </AppleCard>

      <AppleCard>
        <h2 className="text-2xl font-semibold text-[#1D1D1F] mb-4">2. การสร้างตารางสตอรี่บอร์ด</h2>
        <p className="text-[#86868B] mb-4">สั่งให้ AI แปลงไอเดียเป็นตารางสตอรี่บอร์ดที่พร้อมใช้งานจริง ประกอบด้วย:</p>
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="bg-white px-3 py-1 rounded-full text-sm text-[#1D1D1F] border border-gray-200">Scene No</span>
          <span className="bg-white px-3 py-1 rounded-full text-sm text-[#1D1D1F] border border-gray-200">Sketch</span>
          <span className="bg-white px-3 py-1 rounded-full text-sm text-[#1D1D1F] border border-gray-200">Sound</span>
          <span className="bg-white px-3 py-1 rounded-full text-sm text-[#1D1D1F] border border-gray-200">Camera Control</span>
          <span className="bg-white px-3 py-1 rounded-full text-sm text-[#1D1D1F] border border-gray-200">Duration</span>
          <span className="bg-white px-3 py-1 rounded-full text-sm text-[#1D1D1F] border border-gray-200">Script</span>
        </div>
        <p className="text-sm text-[#0066CC] bg-[#0066CC]/10 p-4 rounded-xl">
          💡 อย่าลืมสั่งให้ AI สร้าง "AI text to image prompt" สำหรับนำไปเจนภาพประกอบในแต่ละฉากด้วย!
        </p>
      </AppleCard>

      <AppleCard className="lg:col-span-2">
        <h2 className="text-2xl font-semibold text-[#1D1D1F] mb-6">เทคนิคขั้นสูง (Advanced Prompts)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-[#1D1D1F] text-lg mb-2">สตอรี่บอร์ด 9 ช่อง (มุมกล้องหลากหลาย)</h3>
            <p className="text-[#86868B] text-sm">สั่งให้ AI สร้างภาพ 9 ช่องที่มีมุมกล้องต่างกัน โดยคงท่าทางและสถานที่เดิมไว้ เพื่อหามุมที่ดีที่สุด</p>
          </div>
          <div>
            <h3 className="font-semibold text-[#1D1D1F] text-lg mb-2">Upscale ภาพ</h3>
            <p className="text-[#86868B] text-sm">"ขอให้คุณอัพสเกลภาพในกรอบที่ XXX ให้มีขนาดใหญ่ขึ้น เพื่อที่จะนำไปสร้างเป็น Image to Video"</p>
          </div>
        </div>
      </AppleCard>
    </div>
  </div>
);

const MediaPromptPage = () => (
  <div className="space-y-12 animate-in fade-in duration-700 py-12 px-4 max-w-5xl mx-auto">
    <SectionHeader title="Prompt สำหรับสร้างภาพและวิดีโอ" subtitle="กำกับ AI ให้สร้าง Visual สุดอลังการ" />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <AppleCard>
        <div className="flex items-center gap-3 mb-6">
          <Video size={28} className="text-[#0066CC]" strokeWidth={1.5}/>
          <h2 className="text-2xl font-semibold text-[#1D1D1F]">Text to Video</h2>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-[#1D1D1F] font-semibold mb-1">[SCENE DESCRIPTION]</h3>
            <p className="text-[#86868B] text-sm">ระบุข้อมูลภาพเคลื่อนไหวให้ละเอียด ตัวละคร สิ่งที่เกิดขึ้น มุมกล้อง Mood & Tone</p>
          </div>
          <div>
            <h3 className="text-[#1D1D1F] font-semibold mb-1">[CHARACTER CONTINUITY]</h3>
            <p className="text-[#86868B] text-sm">สำคัญมาก! สั่งให้คงลักษณะตัวละคร รูปร่าง หน้าตา เสื้อผ้า ให้เหมือนภาพอ้างอิงเป๊ะๆ</p>
          </div>
          <div>
            <h3 className="text-[#1D1D1F] font-semibold mb-1">[PERFORMANCE TIMELINE]</h3>
            <p className="text-[#86868B] text-sm">ระบุไทม์ไลน์ว่าใน 0-8 วินาที ต้องการให้เกิดอะไรขึ้นบ้าง</p>
          </div>
          <div>
            <h3 className="text-[#1D1D1F] font-semibold mb-1">[AUDIO / TECH / STYLE]</h3>
            <p className="text-[#86868B] text-sm">กำหนดเสียงประกอบ, สเปคเทคนิค (Frame Rate, ความคมชัด), และ Color Grading</p>
          </div>
        </div>
      </AppleCard>

      <div className="space-y-6">
        <AppleCard>
          <div className="flex items-center gap-3 mb-6">
            <ImageIcon size={28} className="text-[#0066CC]" strokeWidth={1.5}/>
            <h2 className="text-2xl font-semibold text-[#1D1D1F]">Image to Video</h2>
          </div>
          <ul className="space-y-4 text-[#86868B] text-sm">
            <li><strong className="text-[#1D1D1F] font-medium">คำอธิบายฉากโดยละเอียด:</strong> อธิบายให้ AI เข้าใจภาพตรงกันก่อน</li>
            <li><strong className="text-[#1D1D1F] font-medium">กำหนดมุมกล้อง:</strong> ระบุมุมและการเคลื่อนไหวของกล้องให้ชัดเจน</li>
            <li><strong className="text-[#1D1D1F] font-medium">การเคลื่อนไหวของวัตถุ:</strong> ระบุการเคลื่อนไหวของตัวละคร/วัตถุหลัก</li>
            <li><strong className="text-[#1D1D1F] font-medium">กำหนดสไตล์:</strong> ระบุสไตล์งานให้ใกล้เคียงภาพต้นฉบับ</li>
          </ul>
        </AppleCard>

        <AppleCard>
          <h2 className="text-xl font-semibold text-[#1D1D1F] mb-4">องค์ประกอบ Prompt สร้างภาพบุคคล</h2>
          <div className="flex flex-wrap gap-2">
            <span className="bg-white px-3 py-1 rounded-full text-xs text-[#86868B] border border-gray-200">ประเภทภาพ</span>
            <span className="bg-white px-3 py-1 rounded-full text-xs text-[#86868B] border border-gray-200">ตัวแบบ</span>
            <span className="bg-white px-3 py-1 rounded-full text-xs text-[#86868B] border border-gray-200">ท่าทาง</span>
            <span className="bg-white px-3 py-1 rounded-full text-xs text-[#86868B] border border-gray-200">พื้นหลัง</span>
            <span className="bg-white px-3 py-1 rounded-full text-xs text-[#86868B] border border-gray-200">แสง</span>
            <span className="bg-white px-3 py-1 rounded-full text-xs text-[#86868B] border border-gray-200">อารมณ์</span>
          </div>
        </AppleCard>
      </div>
    </div>
  </div>
);

const InstructorPage = () => (
  <div className="space-y-12 animate-in fade-in duration-700 py-12 px-4 max-w-5xl mx-auto">
    <SectionHeader title="แนะนำผู้สอน" subtitle="ทำความรู้จักกับอาจารย์ผู้เชี่ยวชาญ" />
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-1 space-y-6">
        <div className="rounded-[22px] overflow-hidden bg-[#F5F5F7] aspect-[3/4]">
          <img 
            src="https://picsum.photos/seed/instructor/600/800" 
            alt="Asst.Prof. Nantawich Laowishaya" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <AppleCard>
          <h3 className="font-semibold text-[#1D1D1F] text-lg mb-4">Contact</h3>
          <div className="space-y-3 text-[#86868B] text-sm">
            <p>📞 087-671-3559</p>
            <p>✉️ nantawich.l@bu.ac.th</p>
            <p className="break-all">🌐 facebook.com/nantawich</p>
          </div>
        </AppleCard>
      </div>

      <div className="md:col-span-2 space-y-6">
        <AppleCard className="bg-gradient-to-br from-[#F5F5F7] to-[#E8E8ED]">
          <AppleBadge gradient="from-blue-400 to-indigo-400" className="mb-4">Instructor</AppleBadge>
          <h1 className="text-3xl md:text-5xl font-semibold text-[#1D1D1F] mb-2 tracking-tight">Asst.Prof. Nantawich Laowishaya</h1>
          <h2 className="text-xl text-[#86868B]">(ออแอ็ค)</h2>
        </AppleCard>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AppleCard>
            <h3 className="text-xl font-semibold text-[#1D1D1F] mb-4">Expertise Skills</h3>
            <ul className="space-y-2 text-[#86868B]">
              <li>Content Creator</li>
              <li>Technology</li>
              <li>Video Editing</li>
              <li>Data Visualization</li>
              <li>AI for Communication Arts</li>
              <li>Storytelling</li>
            </ul>
          </AppleCard>

          <AppleCard>
            <h3 className="text-xl font-semibold text-[#1D1D1F] mb-4">Education</h3>
            <ul className="space-y-4 text-[#86868B] text-sm">
              <li>
                <div className="font-medium text-[#1D1D1F]">2001 - 2003</div>
                <div>Master's degree, School Of Communication Arts, Bangkok University</div>
              </li>
              <li>
                <div className="font-medium text-[#1D1D1F]">1997 - 2001</div>
                <div>Bachelor's degree, School Of Communication Arts, Bangkok University</div>
              </li>
            </ul>
          </AppleCard>
        </div>

        <AppleCard>
          <h3 className="text-xl font-semibold text-[#1D1D1F] mb-6">Work Experience & Awards</h3>
          <div className="space-y-6 text-[#86868B] text-sm">
            <div>
              <h4 className="text-base font-medium text-[#1D1D1F] mb-2">Instructor at Bangkok University</h4>
              <p>2020 - present: Creative content production and Digital Experience Department</p>
              <p>2001 - 2020: Journalism Department</p>
            </div>
            <div>
              <h4 className="text-base font-medium text-[#1D1D1F] mb-2">Awards</h4>
              <p>🏆 Bangkok University Innovative Teaching Award 2024</p>
            </div>
            <div>
              <h4 className="text-base font-medium text-[#1D1D1F] mb-2">Guest Speaker</h4>
              <p>วิทยากรรับเชิญมากมายในหัวข้อ Generative AI, AI Tools for Video Production, AI Literacy, และเทคโนโลยีการสื่อสาร ให้กับองค์กรชั้นนำและมหาวิทยาลัยต่างๆ (2025-2026)</p>
            </div>
          </div>
        </AppleCard>
      </div>
    </div>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage navigate={setCurrentPage} />;
      case 'outline': return <OutlinePage />;
      case 'ai-prompt': return <AiPromptPage />;
      case 'storyboard': return <StoryboardPromptPage />;
      case 'media': return <MediaPromptPage />;
      case 'instructor': return <InstructorPage />;
      default: return <HomePage navigate={setCurrentPage} />;
    }
  };

  const navItems = [
    { id: 'outline', label: 'โครงร่างเนื้อหา' },
    { id: 'ai-prompt', label: 'Prompt ในงาน AI' },
    { id: 'storyboard', label: 'Prompt สตอรี่บอร์ด' },
    { id: 'media', label: 'Prompt ภาพ/วิดีโอ' },
    { id: 'instructor', label: 'แนะนำผู้สอน' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-[#1D1D1F] selection:bg-[#0066CC] selection:text-white pb-12">
      {/* Top Navbar with Glassmorphism */}
      <nav className="sticky top-0 z-50 backdrop-blur-[20px] bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            <div 
              className="flex-shrink-0 font-semibold text-lg tracking-tight text-[#1D1D1F] cursor-pointer hover:opacity-80 transition-opacity" 
              onClick={() => setCurrentPage('home')}
            >
              AI for Comm Arts
            </div>
            <div className="hidden md:flex space-x-1">
              {navItems.map(item => (
                <button 
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors \${currentPage === item.id ? 'text-[#1D1D1F] bg-[#F5F5F7]' : 'text-[#86868B] hover:text-[#1D1D1F]'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* Mobile nav horizontal scroll */}
        <div className="md:hidden flex overflow-x-auto hide-scrollbar px-4 pb-3 space-x-2 border-t border-gray-50 pt-2">
          {navItems.map(item => (
            <button 
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors \${currentPage === item.id ? 'text-[#1D1D1F] bg-[#F5F5F7]' : 'text-[#86868B]'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {renderPage()}
      </main>
    </div>
  );
}
