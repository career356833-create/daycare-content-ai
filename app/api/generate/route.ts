import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { activity, keywords } = body;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
활동명: ${activity}

키워드:
${keywords}

아래 JSON 형식으로만 응답해.

{
  "알림장":"",
  "가정통신문":"",
  "홈페이지 게시글":"",
  "네이버 블로그 글":"",
  "인스타그램 글":""
}
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    return Response.json({
      success: true,
      result: text,
    });
  } catch (error) {
    console.error(error);

    return Response.json({
      success: false,
      error: "생성 실패",
    });
  }
}