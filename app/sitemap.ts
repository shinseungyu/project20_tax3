import type { MetadataRoute } from 'next';
import postsData from '@/data/posts.json';

/**
 * 글 URL 은 posts.json 에서 파생시킨다. 하드코딩하면 글이 늘어날 때마다 누락된다.
 *
 * 이전 사이트맵에는 홈 + 가이드 3장 + 정책 3장, 총 7개 URL 만 있었다.
 * 실제로 존재하는 /japan-guide 와 /liquor-guide 도 빠져 있어서
 * 헤더 메뉴에는 있는데 사이트맵에는 없는 상태였다.
 */
const POST_IDS = (postsData as { id: number }[]).map((p) => p.id).sort((a, b) => a - b);

// 콘텐츠가 실제로 바뀔 때만 손으로 올린다. new Date() 를 쓰면 배포할 때마다
// 전체 URL 이 "방금 수정됨"으로 나가고, 그런 lastmod 는 구글이 무시한다.
const SITE_UPDATED = new Date('2026-09-05');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://importtaxcalc.com';

  const postEntries: MetadataRoute.Sitemap = POST_IDS.map((id) => ({
    url: `${baseUrl}/board/${id}`,
    lastModified: SITE_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: SITE_UPDATED,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/customs-guide`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tax-exemption`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/country-guide`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/japan-guide`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/liquor-guide`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/board`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...postEntries,
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
