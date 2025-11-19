import { GoogleGenAI } from "@google/genai";
import { AuthorityData } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchAuthorityInfo = async (query: string): Promise<AuthorityData> => {
  try {
    const prompt = `
      I am a citizen in India looking to report a civic issue.
      Target Location: "${query}"
      
      Please use Google Search to identify the administrative and governance details strictly for India.
      
      CRITICAL ANALYSIS STEPS:
      
      1. **Road & Jurisdiction Classification**: 
         - Classify if it's NH (NHAI), SH (PWD), or City Road (Municipality).
         - **CRITICAL**: Identify the **LATEST** and **CURRENTLY ACTIVE** overarching Municipal Corporation or Administrative Body.
           - *Example*: For Bengaluru, specifically check if "Greater Bengaluru Authority (GBA)" has superseded "BBMP" and use the latest active body.
           - Ensure the body listed is the one currently accepting grievances.
      
      2. **Ward Level Details (High Priority)**:
         - Identify the **Ward Number** and **Ward Name** for this specific location. (Crucial for local reporting).
         - Find the address of the local Ward Office or Zonal Office.
         - Identify the title of the ground-level officer responsible (e.g., "Assistant Engineer (AE)", "Junior Engineer (JE)", "Ward Officer"). If a specific name is public, include it; otherwise use the designation.
      
      3. **Grievance Mechanisms**:
         - Find the name and URL of the **official online grievance portal** for this city (e.g., "BBMP Sahaaya", "Namma Bengaluru", "MCGM Portal").
         - Estimate the Standard Operating Procedure (SOP) timeline for road repairs (e.g., "Usually 7-15 days").
      
      4. **Legislative Representative**: 
         - Identify the *current* MLA for the specific constituency.
         - Identify the MLA's Party.
         - Search for **official email ID** on government websites. If not found, return "No concrete evidence...".

      Output strictly as a JSON object inside a markdown code block.
      
      Structure:
      \`\`\`json
      {
        "location": "City, Specific Area",
        "road_type": "NH / SH / City Road",
        "maintenance_authority": "Agency Name",
        "municipal_corp": "Civic Body Name (Latest, e.g. GBA)",
        "ward_name": "Name of Ward",
        "ward_number": "Ward Number (or 'Uncertain')",
        "ward_office_address": "Address of local ward/zonal office",
        "constituency": "Constituency Name",
        "mla_name": "MLA Name",
        "mla_party": "Party Name",
        "mla_contact": "Official Email or 'No concrete evidence...'",
        "officers": [
           { "role": "Assistant Engineer (AE)", "name": "Name or 'Ward AE'", "address": "Office Address" }
        ],
        "grievance_portal_name": "Name of Portal",
        "grievance_portal_url": "URL of Portal",
        "sop_timeline": "e.g. 7 Days",
        "contractor_info": "Info or 'Not available'"
      }
      \`\`\`
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    
    const sources: string[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web?.uri) sources.push(chunk.web.uri);
      });
    }

    const jsonMatch = text?.match(/```json\n([\s\S]*?)\n```/) || text?.match(/```\n([\s\S]*?)\n```/);
    
    if (jsonMatch && jsonMatch[1]) {
      const parsed = JSON.parse(jsonMatch[1]);
      return { ...parsed, sources };
    } else {
      console.warn("Could not parse JSON from Gemini response", text);
      return {
        location: "Unknown",
        constituency: "Unknown",
        ward_name: "Unknown",
        ward_number: "Unknown",
        mla_name: "Unknown",
        mla_party: "Unknown",
        mla_contact: "No concrete evidence",
        municipal_corp: "Municipality",
        maintenance_authority: "Authority",
        road_type: "Unknown",
        contractor_info: "Not found",
        officers: [],
        sources
      };
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to fetch authority information.");
  }
};