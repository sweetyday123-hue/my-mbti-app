import { createClient } from "@supabase/supabase-js";

// docs/supabase-info.md 기재 값 (Publishable Key는 공개용 키로, 클라이언트에 노출되어도 안전합니다)
const SUPABASE_PROJECT_ID = "cjzfowerbkjlprslrutf";
const SUPABASE_URL = `https://${SUPABASE_PROJECT_ID}.supabase.co`;
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_n6qbTiyB5vrp4V_EifTKCQ_NaWiOWmh";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export const MBTI_RESULTS_TABLE = "mbti_results";
