import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";

export function pathsEqual(path1: string, path2: string) {
	const normalizedPath1 = path1.replace(/^\/|\/$/g, "").toLowerCase();
	const normalizedPath2 = path2.replace(/^\/|\/$/g, "").toLowerCase();
	return normalizedPath1 === normalizedPath2;
}

function joinUrl(...parts: string[]): string {
	const joined = parts.join("/");
	return joined.replace(/\/+/g, "/");
}

export function getPostUrlBySlug(slug: string): string {
	return url(`/posts/${slug}/`);
}

/** Turns a tag or category name into one safe URL path segment. */
export function toSlug(name: string): string {
	return name.trim().replace(/[\s/\\?#%]+/g, "-");
}

export function getTagUrl(tag: string): string {
	if (!tag) return url("/");
	return url(`/tag/${encodeURIComponent(toSlug(tag))}/`);
}

export function getCategoryUrl(category: string | null): string {
	const name = category?.trim() || i18n(I18nKey.uncategorized);
	return url(`/category/${encodeURIComponent(toSlug(name))}/`);
}

export function getDir(path: string): string {
	const lastSlashIndex = path.lastIndexOf("/");
	if (lastSlashIndex < 0) {
		return "/";
	}
	return path.substring(0, lastSlashIndex + 1);
}

export function url(path: string) {
	return joinUrl("", import.meta.env.BASE_URL, path);
}
