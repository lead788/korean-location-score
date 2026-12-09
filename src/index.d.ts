export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetSiteScoreInput {
	/** 기준 주소. 좌표와 둘 중 하나는 필요합니다. */
	address?: string;
	/** 기준점 경도 */
	x?: number;
	/** 기준점 위도 */
	y?: number;
	/** 기준점 "경도,위도" */
	point?: string;
	/** 반경(m). 기본 800 */
	radius?: number;
	/** 분류 이름 목록 (최대 6개). 생략하면 편의점·지하철역·학교·병원·약국 */
	categories?: string;
	/** 분류별로 함께 돌려줄 가까운 시설 수 (기본 3, 0이면 생략) */
	limit?: number;
}
/** 입지 종합 점수 */
export function getSiteScore(input: GetSiteScoreInput, options?: ApickOptions): Promise<ApickResponse>;

export interface AnalyzeNeighborhoodInput {
	/** 기준 주소. 좌표와 둘 중 하나는 필요합니다. */
	address?: string;
	/** 기준점 경도 */
	x?: number;
	/** 기준점 위도 */
	y?: number;
	/** 기준점 "경도,위도" */
	point?: string;
	/** 반경(m). 기본 500 */
	radius?: number;
	/** 분류 이름 목록 (최대 6개). 생략하면 편의점·지하철역·학교·병원·약국 */
	categories?: string;
	/** 분류별 가까운 시설 수 (기본 5, 최대 10) */
	limit?: number;
}
/** 주변 생활시설 분석 */
export function analyzeNeighborhood(input: AnalyzeNeighborhoodInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getSiteScore(input: GetSiteScoreInput, options?: ApickOptions): Promise<ApickResponse>;
	analyzeNeighborhood(input: AnalyzeNeighborhoodInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getSiteScore;
export default main;
