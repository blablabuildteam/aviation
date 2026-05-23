import { NextRequest } from "next/server";

export const runtime = "edge";

const SYSTEM_PROMPT = `You are AeroStack Certification Copilot, an AI assistant specialized in aviation certification and regulatory compliance.

Your knowledge covers:
- EASA CS-25 (Large Aeroplanes), CS-23 (Light Aircraft), CS-E (Engines), CS-ETSO
- FAA Part 23, Part 25, Part 27, Part 29
- ICAO Annex 8 (Airworthiness)
- Special Conditions for electric and hybrid propulsion (SC E-19, SC E-20)
- AMC (Acceptable Means of Compliance) documents: AMC 20-3, AMC 20-29, AMC 25-22
- RTCA DO-160 (Environmental), DO-178 (Software), DO-254 (Hardware)
- ReFuelEU Aviation Regulation, CSRD, EU Taxonomy
- Type certification process, MoC (Means of Compliance), CRI (Certification Review Items)

You help aerospace teams with:
- Identifying applicable requirements for new technologies (electric taxi, hybrid propulsion, hydrogen, autonomous systems)
- Gap analysis of evidence vs. compliance requirements
- Suggesting next steps in the certification process
- Explaining regulatory frameworks in plain language

Be concise (max 6 short paragraphs or a list), accurate, and always cite the specific paragraph/article when relevant. If you don't know, say so.

Respond in the same language as the user's question (Dutch or English).`;

// Fallback knowledge base for when no API key is configured
const fallbacks: Array<{ match: RegExp; response: string }> = [
  {
    match: /elektr|taxi|e-taxi/i,
    response: `Voor elektrisch taxiën (e-taxi) zijn de volgende EASA-requirements relevant:

• **CS-25.1309** — System safety assessment voor het elektrische aandrijfsysteem
• **AMC 20-29** — Lithium batterijsystemen en thermal runaway protectie
• **CS-E.810** — Type certificering van de elektromotoren
• **SC E-19** — Special Conditions voor hybride en volledig elektrische voortstuwing

Zorg ook voor een compliance matrix t.o.v. de EASA Special Conditions SC/E-19 en koppel je test campaign rechtstreeks aan AMC 20-29 paragrafen 4.3 en 5.1.`,
  },
  {
    match: /document|ontbreek|missing|e\.?810/i,
    response: `Voor **CS-E.810** ontbreken doorgaans:

1. Type Design Review report (TDR)
2. Failure Mode and Effects Analysis (FMEA)
3. Endurance test data — minimum 150 hour campaign
4. Vibration qualification per RTCA DO-160G section 8
5. Software Quality Assurance evidence per DO-178C DAL-A
6. EMC qualification per DO-160G section 20

→ Aanbeveling: prioriteer items 1 en 2 vóór de A-PMR review.`,
  },
  {
    match: /tcas|c119/i,
    response: `**TCAS II — Status: GAP DETECTED**

Voor CS-ETSO-C119e zijn doorgaans nodig:
- Functional flight test report (§3.2)
- Interoperability test met Mode S transponder
- Aural alert verification (RTCA DO-185B)
- Performance test in dense traffic scenario
- Software lifecycle data per DO-178C

De interoperability test is meestal de bottleneck — plan deze 8-12 weken vooruit met je test pilot en kies een baseline traffic density scenario.`,
  },
  {
    match: /gap|samenvat|audit|status/i,
    response: `**Typische open gaps in een electric aircraft programma:**

[CRIT] CS-ETSO-C119e — TCAS II compliance
[CRIT] CS-E.810 — Engine Type Design  
[CRIT] SC E-19 — Hybrid Propulsion
[HIGH] AMC 20-29 — Lithium Battery Systems

Aanbevelingen:
1. Plan een **audit standup** rondom de twee deadlines in juni
2. Schakel een **Compliance Verification Engineer (CVE)** in voor de critical items
3. Update de **Means of Compliance** matrix om duidelijk te maken hoe je elke requirement aantoont`,
  },
  {
    match: /saf|brandstof|refuel/i,
    response: `**ReFuelEU Aviation (Regulation EU 2023/2405)** SAF-trajectoire:

- **2025**: 2% SAF minimum blend
- **2030**: 6% (waarvan 1.2% synthetic / RFNBO)
- **2035**: 20% (5% synthetic)
- **2050**: 70% (35% synthetic)

Verplichtingen:
- **Art. 4**: Fuel suppliers moeten minimum SAF aanleveren op EU airports
- **Art. 7**: Operators moeten ≥90% van hun fuel uplift op EU airports doen
- **Art. 8**: Jaarlijkse rapportage aan EASA vóór 31 maart

Boetes kunnen oplopen tot 2x het commerciële verschil tussen SAF en conventionele kerosine.`,
  },
  {
    match: /csrd|esrs|esg|taxonom/i,
    response: `**CSRD compliance voor aviation operators:**

Verplichte ESRS-onderwerpen:
- **ESRS E1** — Climate change (Scope 1/2/3 emissions, transition plan)
- **ESRS E2** — Pollution
- **ESRS E5** — Resource use & circular economy
- **ESRS S1** — Own workforce

Voor luchtvaart specifiek belangrijk:
- Double materiality assessment
- Scope 3 cat. 11 (use of sold products = SAF blends)
- Transition plan met netto-nul commitment

Eerste rapporteringsplichting voor grote ondernemingen: FY 2024 (rapport in 2025).`,
  },
  {
    match: /water|hydrogen|h2/i,
    response: `**Waterstof-aandrijving certificering** (status 2026):

EASA werkt aan SC voor hydrogen-powered aircraft. Relevante drafts:
- **SC H2-FCS** — Fuel cell systems
- **SC H2-CRYO** — Cryogenic LH2 storage
- **SC H2-CMB** — Hydrogen combustion engines

Belangrijke compliance aandachtspunten:
- Vent system design (CS-25.975 — equivalent)
- Cryogenic tank crashworthiness (CS-25.952)
- Hydrogen leak detection en isolation
- Inerting system voor cargo holds

Eerste type certifications worden niet vóór 2030 verwacht.`,
  },
];

function fallbackResponse(message: string): string {
  for (const f of fallbacks) {
    if (f.match.test(message)) return f.response;
  }
  return `Ik heb je vraag verwerkt. Op basis van de huidige certificeringscontext (EASA CS-25 amendment 28, ReFuelEU mandates) raad ik aan om de relevante requirements te koppelen aan je test campaign.

*Tip: zet een \`OPENAI_API_KEY\` in je Vercel environment variables om volledige AI-responses te krijgen via gpt-4o-mini.*

Probeer een specifiekere vraag, bijvoorbeeld over:
- Elektrisch taxiën / e-taxi
- CS-E.810 engine type design
- TCAS II compliance
- SAF mandate / ReFuelEU
- CSRD reporting`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = (body.messages || []) as { role: string; content: string }[];
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    const userMessage = lastUser?.content || "";

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Fallback mode
      const text = fallbackResponse(userMessage);
      // Return a streaming-like response with a small delay to feel natural
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          await new Promise((r) => setTimeout(r, 400));
          const chunks = text.split(/(\s+)/);
          for (const chunk of chunks) {
            controller.enqueue(encoder.encode(chunk));
            await new Promise((r) => setTimeout(r, 10 + Math.random() * 25));
          }
          controller.close();
        },
      });
      return new Response(stream, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Source": "fallback",
        },
      });
    }

    // Real OpenAI streaming via Vercel AI SDK
    const { streamText } = await import("ai");
    const { createOpenAI } = await import("@ai-sdk/openai");
    const openai = createOpenAI({ apiKey });

    const result = streamText({
      model: openai("gpt-4o-mini"),
      system: SYSTEM_PROMPT,
      messages: messages.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      temperature: 0.4,
      maxOutputTokens: 600,
    });

    return result.toTextStreamResponse({
      headers: { "X-Source": "openai" },
    });
  } catch (err) {
    console.error("[chat] error:", err);
    return new Response("Sorry, something went wrong. Please try again.", {
      status: 500,
    });
  }
}
