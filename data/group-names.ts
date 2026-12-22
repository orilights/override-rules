/**
 * 代理组的展示名称与命名辅助函数。
 */

/** 地区代理组名称的统一后缀，例如「香港」→「香港节点」。 */
const NODE_SUFFIX = "节点";

/** 所有策略组的显示名称。 */
export const PROXY_GROUPS = {
	SELECT: "选择代理",
	MANUAL: "手动选择",
	AUTO: "自动选择",
	FALLBACK: "故障转移",
	LANDING: "落地节点",
	LOW_COST: "低倍率节点",
	FRONT_PROXY: "前置代理",
	AI_SERVICE: "AI服务",
	APPLE: "苹果服务",
	GOOGLE: "谷歌服务",
	MICROSOFT: "微软服务",
	XBOX: "Xbox",
	TAILSCALE: "Tailscale",
	GITHUB: "Github",
	YOUTUBE: "Youtube",
	NETFLIX: "Netflix",
	TIKTOK: "TikTok",
	SPOTIFY: "Spotify",
	TELEGRAM: "Telegram",
	TWITTER: "Twitter",
	GLOBAL: "GLOBAL",
	FINAL: "Final",
} as const;

/**
 * 将纯地区名转换为带后缀的代理组名称。
 * @param country - 纯地区名（不含后缀），例如「香港」
 */
export function countryGroupName(country: string): string {
	return `${country}${NODE_SUFFIX}`;
}
