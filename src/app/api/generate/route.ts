import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { OpenAI } = await import("openai");
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const body = await req.json();
    const { garmentType, performanceRequirements, sustainabilityPreferences, budget, countryOfManufacture } = body;

    const prompt = `You are an expert textile engineer and fabric sourcing consultant. Generate a comprehensive AI Fabric & Material Sourcing Report based on the following inputs:

**Inputs:**
- Garment Type: ${garmentType || "Not specified"}
- Performance Requirements: ${performanceRequirements || "Not specified"}
- Sustainability Preferences: ${sustainabilityPreferences || "Not specified"}
- Budget: ${budget || "Not specified"}
- Country of Manufacture: ${countryOfManufacture || "Not specified"}

**Output a detailed report with these sections:**

## 1. Fabric Recommendations (3-5 Options)
For each recommended fabric/material provide:
- Fabric name and fiber content
- Weight (gsm) and construction type
- Key performance characteristics
- Sustainability rating (1-5 leaves or similar)
- Estimated cost per meter/yard at bulk pricing
- Best use cases and limitations

## 2. Supplier Types & Sourcing Channels
Recommend specific types of suppliers:
- Mill types (vertical mill, commission weaver, trading company, etc.)
- Geographic sourcing recommendations
- Minimum order quantities to expect
- Lead time estimates
- Recommended trade shows or sourcing platforms

## 3. Sustainability Analysis
Provide a comparative sustainability analysis covering:
- Fiber origin (organic, recycled, conventional)
- Certifications available (GOTS, OEKO-TEX, GRS, etc.)
- Water/energy consumption comparison
- End-of-life considerations (recyclability, biodegradability)
- Green marketing claims that are vs. aren't substantiated

## 4. Cost Estimates
Provide a cost breakdown table:
- Fabric cost per unit at various volume tiers
- Finishing/trreatment costs
-MOQ pricing tiers
- Total landed cost estimate

## 5. Sourcing Recommendations
Provide 3-4 actionable next steps with specific supplier types to contact and questions to ask.

Format everything clearly with tables and lists. Be specific with fiber content, certifications, and pricing ranges.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: "You are a world-class textile engineer and sustainable fashion sourcing expert with deep knowledge of global fabric mills, fiber technologies, and supply chain transparency.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.75,
      max_tokens: 2500,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
