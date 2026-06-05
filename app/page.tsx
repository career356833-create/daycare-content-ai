"use client";

import { useState } from "react";

const tabs = ["알림장", "가정통신문", "홈페이지 게시글", "네이버 블로그", "인스타그램"];

export default function Home() {
  const [activeTab, setActiveTab] = useState("알림장");
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activity, setActivity] = useState("");
  const [keywords, setKeywords] = useState("");
  const [contents, setContents] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<string[]>([]);
  const handleGenerate = async () => {
    if (!activity.trim() || !keywords.trim()) {
      alert("활동명과 키워드를 입력해주세요.");
      return;
    }

    setLoading(true);
    setGenerated(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activity, keywords }),
      });

      const data = await response.json();

      if (!data.success) {
        alert("콘텐츠 생성에 실패했습니다.");
        return;
      }

      const cleanedResult = data.result
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const parsed = JSON.parse(cleanedResult);

      setContents({
        알림장: parsed["알림장"] || "",
        가정통신문: parsed["가정통신문"] || "",
        "홈페이지 게시글": parsed["홈페이지 게시글"] || "",
        "네이버 블로그": parsed["네이버 블로그 글"] || "",
        인스타그램: parsed["인스타그램 글"] || "",
      });

      setGenerated(true);
      setActiveTab("알림장");
    } catch (error) {
      console.error(error);
      alert("오류가 발생했습니다. API 키 또는 서버 로그를 확인해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    const text = contents[activeTab] || "";
    await navigator.clipboard.writeText(text);
    alert("복사되었습니다.");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <aside className="w-full lg:w-72 bg-white/80 backdrop-blur-md border-r border-slate-200 p-6 shadow-sm">
          <h1 className="text-3xl font-extrabold text-slate-800 mb-2">
            🌈 키즈콘텐츠 AI
          </h1>
          <p className="text-sm text-slate-500 mb-8">
            어린이집 업무를 5분 안에 정리해요
          </p>

          <nav className="space-y-3 text-sm">
            <div className="rounded-xl bg-gradient-to-r from-sky-500 to-emerald-400 text-white px-4 py-3 font-semibold shadow-md">
              🏫 어린이집
            </div>
            <div className="rounded-xl px-4 py-3 hover:bg-sky-50 text-slate-600">
              🛡️ 보험설계사
            </div>
            <div className="rounded-xl px-4 py-3 hover:bg-sky-50 text-slate-600">
              📚 학원
            </div>
            <div className="rounded-xl px-4 py-3 hover:bg-sky-50 text-slate-600">
              🌿 노인복지시설
            </div>
          </nav>
        </aside>

        <section className="flex-1 p-4 lg:p-10">
          <div className="mb-8">
            <p className="text-sm text-sky-600 font-bold mb-2">
              Daycare Content Automation
            </p>
            <h2 className="text-5xl font-extrabold text-slate-800">
              어린이집 콘텐츠 자동화
            </h2>
            <p className="text-slate-600 mt-4 leading-8">
              사진과 활동정보만 입력하면 알림장, 가정통신문, 홈페이지 게시글,
              네이버 블로그, 인스타그램 콘텐츠를 한 번에 생성합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-white p-8">
              <h3 className="text-2xl font-extrabold text-slate-800 mb-6">
                ✏️ 콘텐츠 입력
              </h3>

              <div className="mb-5">
                <label className="block mb-2 font-bold text-slate-700">
                  활동명
                </label>
                <input
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="border border-slate-200 bg-slate-50 p-4 rounded-2xl w-full outline-none focus:ring-2 focus:ring-sky-300"
                  placeholder="예: 숲체험"
                />
              </div>

              <div className="mb-5">
                <label className="block mb-2 font-bold text-slate-700">
                  키워드
                </label>
                <textarea
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="border border-slate-200 bg-slate-50 p-4 rounded-2xl w-full outline-none focus:ring-2 focus:ring-sky-300"
                  rows={5}
                  placeholder="도토리, 관찰, 산책, 친구, 자연"
                />
              </div>

              <div className="mb-6">
  <label className="block mb-2 font-bold text-slate-700">
    활동 사진 업로드
  </label>

  <label className="flex flex-col items-center justify-center border-2 border-dashed border-sky-300 rounded-3xl p-8 bg-sky-50/70 cursor-pointer hover:bg-sky-100 transition">
    <div className="text-4xl mb-3">📸</div>
    <p className="font-bold text-slate-700">사진을 선택하거나 업로드하세요</p>
    <p className="text-sm text-slate-500 mt-2">
      여러 장의 활동 사진을 한 번에 선택할 수 있습니다.
    </p>

    <input
      type="file"
      multiple
      accept="image/*"
      className="hidden"
      onChange={(e) => {
        const files = Array.from(e.target.files || []);

        const imageUrls = files.map((file) =>
          URL.createObjectURL(file)
        );

        setPhotos(imageUrls);
      }}
    />
  </label>

  {photos.length > 0 && (
    <div className="mt-5">
      <p className="font-semibold text-sky-600">
        📸 업로드된 사진 {photos.length}장
      </p>

      <div className="grid grid-cols-3 gap-3 mt-4">
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`photo-${index}`}
            className="w-full h-24 object-cover rounded-xl shadow"
          />
        ))}
      </div>
    </div>
  )}
</div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-gradient-to-r from-sky-500 to-emerald-400 text-white px-6 py-4 rounded-2xl font-extrabold shadow-lg hover:scale-[1.02] transition disabled:bg-slate-400"
              >
                {loading ? "AI가 작성 중입니다..." : "✨ 콘텐츠 생성"}
              </button>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-white p-8">
              <h3 className="text-2xl font-extrabold text-slate-800 mb-6">
                📄 생성 결과
              </h3>

              {!generated ? (
                <div className="h-96 flex items-center justify-center text-center text-slate-400 border border-slate-100 rounded-3xl bg-slate-50">
                  <div>
                    <p className="text-lg font-bold">아직 생성된 콘텐츠가 없습니다.</p>
                    <p className="text-sm mt-2">
                      활동명과 키워드를 입력한 뒤 콘텐츠 생성을 눌러보세요.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {tabs.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition ${
                          activeTab === tab
                            ? "bg-gradient-to-r from-sky-500 to-emerald-400 text-white shadow"
                            : "bg-slate-100 text-slate-700 hover:bg-sky-100"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="border border-slate-100 rounded-3xl p-6 bg-slate-50 min-h-72">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-extrabold text-slate-800">
                        {activeTab}
                      </h4>
                      <button
                        onClick={handleCopy}
                        className="text-sm bg-white border border-slate-200 px-4 py-2 rounded-xl hover:bg-sky-50"
                      >
                        복사하기
                      </button>
                    </div>

                    <p className="leading-8 text-slate-700 whitespace-pre-line">
                      {contents[activeTab]}
                    </p>
                    {photos.length > 0 && (
  <div className="mt-6">
    <p className="font-bold text-slate-700 mb-3">
      첨부 사진
    </p>

    <div className="grid grid-cols-3 gap-3">
      {photos.map((photo, index) => (
        <img
          key={index}
          src={photo}
          alt={`attached-photo-${index}`}
          className="w-full h-28 object-cover rounded-xl shadow"
        />
      ))}
    </div>
  </div>
)}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}